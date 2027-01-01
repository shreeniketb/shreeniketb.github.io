-- 1. FPY by plant
-- Plant 2 is the worst
SELECT plant, COUNT(1) AS charges, SUM(passed) AS passed, ROUND(100.0*AVG(passed), 1) AS fpy_pct
FROM master
GROUP BY plant
ORDER BY fpy_pct;

-- 2. FPY by plant and shift
-- Night looks worse
SELECT plant, shift, COUNT(1) AS charges, SUM(1-passed) AS failures, ROUND(100.0*AVG(passed), 1) AS fpy_pct
FROM master
GROUP BY plant, shift
ORDER BY plant, shift;

-- 3. FPY by supplier
-- Supplier C stands out
SELECT supplier, COUNT(1) AS charges, SUM(passed) AS passed, ROUND(100.0*AVG(passed), 1) AS fpy_pct
FROM master
GROUP BY supplier
ORDER BY fpy_pct;

-- 4. Plant 2 by supplier and shift
-- It's the wood, not the shift
SELECT shift, supplier,
       COUNT(1) AS charges,
       SUM(1 - passed) AS failures,
       ROUND(100.0 * AVG(passed), 1) AS fpy_pct
FROM master
WHERE plant = 'Plant 2'
GROUP BY shift, supplier
ORDER BY supplier, shift;

-- 5. FPY by moisture band
-- Failures climb from about 22%
SELECT CASE 
        WHEN moisture_pct IS NULL THEN 'Unknown'
        WHEN moisture_pct < 18 THEN '1. Under 18'
        WHEN moisture_pct < 20 THEN '2. 18-20'
        WHEN moisture_pct < 22 THEN '3. 20-22'
        WHEN moisture_pct < 24 THEN '4. 22-24'
        ELSE '5. 24 or more'
    END AS moisture_band, 
    COUNT(1) AS charges, 
    SUM(1-passed) AS failures, 
    ROUND(100.0*AVG(passed), 1) AS fpy_pct
FROM master
GROUP BY moisture_band
ORDER BY moisture_band;

-- 6. Failures with wood under 20%
-- A second problem, at Plant 3
SELECT charge_id, plant, supplier, treat_start, moisture_pct, retention_value
FROM master 
WHERE passed = 0
AND moisture_pct < 20
ORDER BY treat_start;

-- 7. Plant 3 by month, actual vs expected
-- The readings were off in August
SELECT strftime('%m', treat_start) AS month, 
        COUNT(1) AS charges,
        SUM(1-passed) AS failures, 
        ROUND(AVG(retention_value / (solution_conc_pct*solution_uptake_pcf/100)), 2) AS actual_vs_expected
FROM master
WHERE plant = 'Plant 3'
GROUP BY month
ORDER BY month;
