// Checks what the public "anon" key can do, from inside a transaction.
// Each probe runs in a savepoint as role anon and is rolled back, so the
// checks never leave data behind. Exported for apply_sql.js --dry-run;
// run alone (after the policies are live) with:
//   node --env-file=.env.local scripts/rls_checks.js
async function probe(tx, label, sql, expectOk) {
    await tx.$executeRawUnsafe('SAVEPOINT probe');
    let ok = true, detail = '';
    try {
        await tx.$executeRawUnsafe('SET LOCAL ROLE anon');
        const r = await tx.$queryRawUnsafe(sql);
        detail = Array.isArray(r) ? `${r.length} row(s)${r[0] && r[0].n !== undefined ? `, n=${r[0].n}` : ''}` : String(r);
    } catch (e) {
        ok = false;
        detail = (e.meta && e.meta.message) || e.message.split('\n').pop();
    }
    await tx.$executeRawUnsafe('ROLLBACK TO SAVEPOINT probe');
    const pass = ok === expectOk;
    console.log(`${pass ? 'PASS' : 'FAIL'}  ${label.padEnd(58)} ${ok ? 'allowed' : 'denied'} (${detail.slice(0, 80)})`);
    return pass;
}

async function rlsChecks(tx) {
    const results = [
        // what the app must still be able to do
        await probe(tx, 'app: read products + images + videos', `select count(*)::int n from "Product" p left join "ProductImage" i on i."productId"=p.id left join "ProductVideo" v on v."productId"=p.id`, true),
        await probe(tx, 'app: create elite male', `insert into "Product"(id,name,slug,description,type,price,"stockQuantity","categoryId","updatedAt") values ('rls_test','t','rls-test','t','REPRODUCTOR_PREMIUM',1,1,'cat_rep',now()) returning id`, true),
        await probe(tx, 'app: update elite male stock', `update "Product" set "stockQuantity"="stockQuantity" where type='REPRODUCTOR_PREMIUM' returning id`, true),
        await probe(tx, 'app: add image to a breeding product', `insert into "ProductImage"(id,"productId",url) select 'rls_img', id, 'https://x/y.jpg' from "Product" where type='REPRODUCTOR_PREMIUM' limit 1 returning id`, true),
        await probe(tx, 'app: add corral video to a lot', `insert into "ProductVideo"(id,"productId",url) select 'rls_vid', id, 'https://x/y.mp4' from "Product" where type='REPRODUCTOR_COMERCIAL' limit 1 returning id`, true),
        // what must now be blocked
        await probe(tx, 'blocked: read users', `select count(*)::int n from "User"`, false),
        await probe(tx, 'blocked: read orders', `select count(*)::int n from "Order"`, false),
        await probe(tx, 'blocked: read sessions', `select count(*)::int n from "Session"`, false),
        await probe(tx, 'blocked: edit blog', `update "BlogPost" set title=title returning id`, false),
        await probe(tx, 'blocked: truncate products', `truncate "Product" cascade`, false),
        await probe(tx, 'blocked: create non-breeding product', `insert into "Product"(id,name,slug,description,type,price,"stockQuantity","categoryId","updatedAt") values ('rls_bad','t','rls-bad','t','ALIMENTO',1,1,'cat_ali',now()) returning id`, false),
    ];
    const failed = results.filter((r) => !r).length;
    console.log(failed ? `${failed} check(s) FAILED` : 'all checks passed');
    if (failed) throw new Error('RLS_CHECKS_FAILED');
}

module.exports = rlsChecks;

if (require.main === module) {
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    prisma
        .$transaction(async (tx) => { await rlsChecks(tx); throw new Error('DONE'); }, { timeout: 60000 })
        .catch((e) => { if (e.message !== 'DONE') { console.error(e.message); process.exitCode = 1; } })
        .finally(() => prisma.$disconnect());
}
