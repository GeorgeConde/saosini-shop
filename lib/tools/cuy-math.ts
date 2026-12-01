/**
 * Cuy production math, ported unchanged from the Saosini cost calculator
 * (GeorgeConde/saosini-costos, src/utils/calculatorLogic.js). Defaults are the
 * farm's own parameters. Pure functions: used by the free tools (client) and
 * the premium cost calculator.
 */

export const DEFAULTS = {
    // Biological
    totalMothers: 100,
    totalMales: 14,
    matingRatio: 7,
    pupsPerBirth: 3,
    gestationDays: 67,
    weaningDays: 14,
    fatteningDays: 46,
    birthMortalityPct: 4,
    lactationMortalityPct: 15,
    fatteningMortalityPct: 5,
    // Feeding (g/day per animal)
    concentratePrice: 0,
    concentrateWeightKg: 40,
    foragePrice: 0,
    forageWeightKg: 1,
    motherConcGrams: 30,
    motherForageGrams: 150,
    pupConcGrams: 10,
    pupForageGrams: 50,
    fatteningConcGrams: 20,
    fatteningForageGrams: 100,
    // Fixed costs
    monthlySalary: 0,
    monthlyBiosecurity: 0,
    monthlyBedding: 0,
    monthlyUtilities: 0,
    shedCost: 0,
    shedYears: 10,
    equipmentCost: 0,
    equipmentYears: 5,
    replacementCost: 0,
    replacementLifeMonths: 18,
    // Sale
    salePrice: 0,
    avgWeightKg: 0.8,
};

export type CuyInputs = typeof DEFAULTS;

const safe = (value: number, fallback = 1) => (Number.isFinite(value) && value !== 0 ? value : fallback);
const num = (v: number) => (Number.isFinite(v) ? v : 0);

/** Herd structure in steady state (Little's law), no prices involved. */
export function herd(d: Pick<CuyInputs, "totalMothers" | "totalMales" | "pupsPerBirth" | "gestationDays" | "weaningDays" | "fatteningDays" | "birthMortalityPct" | "lactationMortalityPct" | "fatteningMortalityPct">) {
    const cycleDays = num(d.gestationDays) + num(d.weaningDays);
    const liveBornPups = num(d.pupsPerBirth) * (1 - num(d.birthMortalityPct) / 100);
    const weanedPups = liveBornPups * (1 - num(d.lactationMortalityPct) / 100);
    const breeders = num(d.totalMothers) + num(d.totalMales);
    const lactating = num(d.totalMothers) * (num(d.weaningDays) / safe(cycleDays)) * liveBornPups;
    const fattening = ((num(d.totalMothers) * weanedPups) / safe(cycleDays)) * num(d.fatteningDays);
    const partosPerYear = 365 / safe(cycleDays);
    const birthsPerYear = num(d.totalMothers) * partosPerYear;
    const weanedPerYear = birthsPerYear * weanedPups;
    const marketPerYear = weanedPerYear * (1 - num(d.fatteningMortalityPct) / 100);
    return {
        cycleDays,
        partosPerYear,
        liveBornPups,
        weanedPups,
        population: { breeders, lactating, fattening, total: breeders + lactating + fattening },
        perYear: { births: birthsPerYear, pupsBorn: birthsPerYear * liveBornPups, weaned: weanedPerYear, market: marketPerYear },
        perMonth: { market: marketPerYear / 12 },
    };
}

/** Daily and monthly feed needs of the whole herd (kg). */
export function feedNeeds(d: CuyInputs) {
    const h = herd(d);
    const breeders = h.population.breeders;
    const concG = breeders * d.motherConcGrams + h.population.lactating * d.pupConcGrams + h.population.fattening * d.fatteningConcGrams;
    const forageG = breeders * d.motherForageGrams + h.population.lactating * d.pupForageGrams + h.population.fattening * d.fatteningForageGrams;
    return {
        herd: h,
        daily: { concentrateKg: concG / 1000, forageKg: forageG / 1000 },
        monthly: { concentrateKg: (concG * 30) / 1000, forageKg: (forageG * 30) / 1000 },
        bagsPerMonth: (concG * 30) / 1000 / safe(d.concentrateWeightKg),
    };
}

/** Breeding calendar from a mating date, using the farm's cycle lengths. */
export function breedingCalendar(matingDate: Date, gestationDays: number, weaningDays: number, fatteningDays: number) {
    const add = (base: Date, days: number) => new Date(base.getTime() + days * 86400000);
    const birth = add(matingDate, gestationDays);
    const weaning = add(birth, weaningDays);
    const market = add(weaning, fatteningDays);
    const cycle = gestationDays + weaningDays;
    const nextBirths = [1, 2, 3].map((n) => add(birth, cycle * n));
    return { birth, weaning, market, nextBirths, partosPerYear: 365 / safe(cycle) };
}

/** Full production cost model (unchanged formulas from saosini-costos). */
export function calculateAll(d: CuyInputs) {
    const h = herd(d);
    const { cycleDays } = h;
    const totalPopulation = h.population.total;

    const concCostPerGram = d.concentratePrice / (safe(d.concentrateWeightKg) * 1000);
    const forageCostPerGram = d.foragePrice / (safe(d.forageWeightKg) * 1000);

    const motherFeedCost = cycleDays * (d.motherConcGrams * concCostPerGram + d.motherForageGrams * forageCostPerGram);
    const maleCostPerMother = motherFeedCost / safe(d.matingRatio);
    const pupFeedCostPerPup = d.weaningDays * (d.pupConcGrams * concCostPerGram + d.pupForageGrams * forageCostPerGram);
    const fatteningFeedCost = d.fatteningDays * (d.fatteningConcGrams * concCostPerGram + d.fatteningForageGrams * forageCostPerGram);

    const dailyShed = d.shedCost / (safe(d.shedYears) * 365);
    const dailyEquipment = d.equipmentCost / (safe(d.equipmentYears) * 365);
    const monthlyOpCosts = d.monthlySalary + d.monthlyBiosecurity + d.monthlyBedding + d.monthlyUtilities;
    const dailyOpCosts = monthlyOpCosts / 30;
    const dailyReplacement = (d.replacementCost * d.totalMothers) / (safe(d.replacementLifeMonths) * 30);
    const totalDailyFixed = dailyShed + dailyEquipment + dailyOpCosts + dailyReplacement;
    const dailyFixedPerAnimal = totalDailyFixed / safe(totalPopulation);

    const liveBornPups = h.liveBornPups;
    const weanedPups = h.weanedPups;
    const weaningCost =
        weanedPups > 0 ? (motherFeedCost + maleCostPerMother + pupFeedCostPerPup * liveBornPups + dailyFixedPerAnimal * cycleDays) / weanedPups : 0;

    const survivalRate = 1 - d.fatteningMortalityPct / 100;
    const totalMarketCost = survivalRate > 0 ? (weaningCost + fatteningFeedCost + dailyFixedPerAnimal * d.fatteningDays) / survivalRate : 0;

    const costPerKg = d.avgWeightKg > 0 ? totalMarketCost / d.avgWeightKg : 0;
    const profitPerUnit = d.salePrice - totalMarketCost;
    const profitMargin = d.salePrice > 0 ? (profitPerUnit / d.salePrice) * 100 : 0;

    const weanedPerBirth = weanedPups / safe(d.pupsPerBirth);
    const annualProduction = d.totalMothers * h.partosPerYear * weanedPerBirth * survivalRate;

    // Cost distribution (same method as the original dashboard)
    const days = cycleDays + d.fatteningDays;
    const totalFeedCostPerCuy = motherFeedCost + maleCostPerMother + pupFeedCostPerPup * liveBornPups + fatteningFeedCost;
    const totalFixedCostPerCuy = dailyFixedPerAnimal * days;
    const totalLaborCostPerCuy = (d.monthlySalary / 30 / safe(totalPopulation)) * days;
    const survivorsPerBirth = weanedPerBirth * survivalRate;
    const feedPortion = totalFeedCostPerCuy / safe(survivorsPerBirth);
    const laborPortion = totalLaborCostPerCuy / safe(survivorsPerBirth);
    const fixedPortion = totalFixedCostPerCuy / safe(survivorsPerBirth);
    const totalPortions = feedPortion + laborPortion + fixedPortion;
    const costDistribution = [
        { name: "Alimentación", value: Math.round((feedPortion / safe(totalPortions)) * 100) },
        { name: "Mano de obra", value: Math.round((laborPortion / safe(totalPortions)) * 100) },
        { name: "Costos fijos", value: Math.round((fixedPortion / safe(totalPortions)) * 100) },
    ];

    return {
        herd: h,
        totalMarketCost,
        weaningCost,
        costPerKg,
        profitPerUnit,
        profitMargin,
        annualProduction: Math.round(annualProduction),
        monthlyProfit: (profitPerUnit * annualProduction) / 12,
        monthlyOpCosts,
        costDistribution,
        feed: { motherFeedCost, maleCostPerMother, pupFeedCostPerPup, fatteningFeedCost },
    };
}
