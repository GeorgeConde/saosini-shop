// Runs a .sql file against DATABASE_URL statement by statement inside the
// file's own BEGIN/COMMIT. With --dry-run it rolls back instead of
// committing and runs the RLS checks in scripts/rls_checks.js first.
//
//   node --env-file=.env.local scripts/apply_sql.js <file.sql> [--dry-run]
const fs = require('fs');
const { PrismaClient } = require('@prisma/client');

const [file, flag] = process.argv.slice(2);
const dryRun = flag === '--dry-run';
const prisma = new PrismaClient();

function statements(sql) {
    return sql
        .split('\n')
        .filter((l) => !l.trim().startsWith('--'))
        .join('\n')
        .split(/;\s*\n/)
        .map((s) => s.trim())
        .filter((s) => s && !/^(BEGIN|COMMIT)$/i.test(s));
}

(async () => {
    const stmts = statements(fs.readFileSync(file, 'utf8'));
    await prisma.$transaction(async (tx) => {
        for (const s of stmts) await tx.$executeRawUnsafe(s);
        console.log(`applied ${stmts.length} statements`);
        if (dryRun) {
            await require('./rls_checks')(tx);
            throw new Error('DRY_RUN_ROLLBACK');
        }
    }, { timeout: 60000 });
    console.log('committed');
})()
    .catch((e) => {
        if (e.message === 'DRY_RUN_ROLLBACK') console.log('dry run: rolled back, nothing saved');
        else { console.error('FAILED, nothing saved:', e.message); process.exitCode = 1; }
    })
    .finally(() => prisma.$disconnect());
