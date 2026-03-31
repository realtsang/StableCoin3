/**
 * policy-detail-data.js
 * 8 Policy Dimensions × 30 Indicators for each country.
 * Source: Stablecoins Tracker (8+30) research dataset.
 *
 * Structure per country:
 *   entity        — Entity Qualification       (5 indicators)
 *   financial     — Financial Prudence          (3 indicators)
 *   reserve       — Reserve Management          (5 indicators)
 *   operational   — Operational Compliance      (7 indicators + SAR implicit in AML)
 *   transparency  — Transparency                (6 indicators)
 *   technology    — Technology Compliance       (5 indicators)
 *   efficiency    — Operational Efficiency      (5 indicators)
 *   commercial    — Commercial Value            (3 indicators)
 */

/* ── Shared MiCA template (all EU/EEA countries) ── */
const _MICA = {
    entity: {
        legalEntity:          'Yes',
        directorsResidency:   'Yes',
        localOps:             '2 directors',
        bgCheck:              'Yes',
        complianceOfficer:    'Yes'
    },
    financial: {
        minCapital:           'EUR 350,000',
        dynamicCapital:       '2% – 3% of reserve assets',
        issuanceSensitivity:  'Yes (EUR 200M daily cap for significant ARTs)'
    },
    reserve: {
        pegCurrency:          'Fiat only (basket)',
        eligibleAssets:       'Min. 30% cash at credit institutions',
        legalSegregation:     'Statutory Segregation',
        interestToHolders:    'No',
        ringFencing:          'Level 2 (high segregation)'
    },
    operational: {
        kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
        travelRule:   'EUR 0 (all transfers subject to Travel Rule)',
        blacklist:    'Yes',
        txLimits:     'Yes (significant ART limits apply)'
    },
    transparency: {
        disclosureFreq:      'Monthly',
        attestationFreq:     'Monthly',
        annualAudit:         'Yes',
        reserveAudit:        'Yes',
        onChainRecon:        'Encouraged',
        mandatoryTimeline:   '15 Days'
    },
    technology: {
        smartContractAudit:  'Yes (annual)',
        keyManagement:       'Yes (DORA compliant)',
        dataPrivacy:         'Yes (GDPR)',
        disasterRecovery:    'Yes (2h RTO)',
        interoperability:    'Yes'
    },
    efficiency: {
        redemptionRight:      'Yes',
        redemptionTimeline:   'T+2',
        redemptionThreshold:  'No',
        redemptionFees:       'Yes',
        fiatRamp:             'Fully Licensed (EMI / ART)'
    },
    commercial: {
        licensingStatus:      'Regulated under MiCA',
        marketAccess:         'Yes (27 EU + 3 EEA countries)',
        bizDiversification:   'Limited (ancillary services only)'
    }
};

const COUNTRY_POLICY_DETAIL = {

    /* ════════════════════ AMERICAS ════════════════════ */

    US: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No / Variable (no federal mandate; some states require local agent)',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'USD 1M – 5M (varies by state)',
            dynamicCapital:       'Risk-based',
            issuanceSensitivity:  'Yes'
        },
        reserve: {
            pegCurrency:          'USD only',
            eligibleAssets:       'Variable (Treasuries, cash, approved instruments)',
            legalSegregation:     'Segregated Custody',
            interestToHolders:    'No',
            ringFencing:          'Level 1–2 (varies by law)'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'USD 3,000',
            blacklist:    'Yes (OFAC)',
            txLimits:     'None'
        },
        transparency: {
            disclosureFreq:      'Daily / Weekly (major issuers)',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes (common practice)',
            mandatoryTimeline:   '5 – 10 Days'
        },
        technology: {
            smartContractAudit:  'Yes (external audit)',
            keyManagement:       'Yes (high-grade HSM)',
            dataPrivacy:         'Yes (state-level laws)',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'Yes (institutional threshold)',
            redemptionFees:       'Yes',
            fiatRamp:             'Regulated (State / Federal)'
        },
        commercial: {
            licensingStatus:      'State / Federal regulated',
            marketAccess:         'Partial (mutual recognition pending)',
            bizDiversification:   'Not permitted'
        }
    },

    BR: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'BRL minimum (amount not fixed — proportional)',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'BRL / USD',
            eligibleAssets:       'Full cash or highly liquid assets required',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High (Level 2)'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'BRL 100,000',
            blacklist:    'Yes',
            txLimits:     'BRL 100,000'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '5 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (BCB regulated)',
            marketAccess:         'Brazil',
            bizDiversification:   'Not specified'
        }
    },

    BS: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'BSD 250,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'BSD / USD',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Custody',
            interestToHolders:    'No',
            ringFencing:          'Medium (Level 1)'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'USD 1,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '5 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (SCB regulated)',
            marketAccess:         'Bahamas',
            bizDiversification:   'Not specified'
        }
    },

    /* ════════════════════ ASIA-PACIFIC ════════════════════ */

    AU: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'AUD 2,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'Yes'
        },
        reserve: {
            pegCurrency:          'AUD / USD / EUR / GBP',
            eligibleAssets:       'Min. 70% cash or near-cash',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'AUD 10,000',
            blacklist:    'Yes',
            txLimits:     'Yes'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '4 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (ASIC / RBA)',
            marketAccess:         'Australia + Cross-border',
            bizDiversification:   'Not specified'
        }
    },

    HK: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'HKD 25,000,000',
            dynamicCapital:       '1% of circulating supply',
            issuanceSensitivity:  'Yes'
        },
        reserve: {
            pegCurrency:          'Fiat only (single peg)',
            eligibleAssets:       'Min. 20% cash reserves',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'Level 2'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'HKD 8,000',
            blacklist:    'Yes',
            txLimits:     'None'
        },
        transparency: {
            disclosureFreq:      'Monthly',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '10 Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'Yes',
            fiatRamp:             'Fully Licensed (FRS)'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (HKMA)',
            marketAccess:         'No (domestic only)',
            bizDiversification:   'Not permitted'
        }
    },

    JP: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes (representative director must be Japan resident)',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'JPY 100,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'JPY / USD',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Custody',
            interestToHolders:    'No',
            ringFencing:          'Medium'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'JPY 1,000,000',
            blacklist:    'Yes',
            txLimits:     'JPY 1,000,000'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '7 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (JFSA)',
            marketAccess:         'Japan + Cross-border',
            bizDiversification:   'Not specified'
        }
    },

    SG: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'SGD 1,000,000',
            dynamicCapital:       'Higher of SGD 1M or 1% of outstanding stablecoins',
            issuanceSensitivity:  'Yes (SGD 5B threshold triggers enhanced oversight)'
        },
        reserve: {
            pegCurrency:          'G10 currencies + SGD',
            eligibleAssets:       'Min. 30% cash reserves',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'Level 2'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'SGD 1,500',
            blacklist:    'Yes',
            txLimits:     'None'
        },
        transparency: {
            disclosureFreq:      'Monthly',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Optional',
            mandatoryTimeline:   '10 Days'
        },
        technology: {
            smartContractAudit:  'Yes (pre-launch)',
            keyManagement:       'Yes (TRM compliant)',
            dataPrivacy:         'Yes (PDPA)',
            disasterRecovery:    'Yes (4h RTO)',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+5',
            redemptionThreshold:  'No',
            redemptionFees:       'Yes',
            fiatRamp:             'Fully Licensed (FRS / FAST)'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (MAS)',
            marketAccess:         'No (domestic-focused)',
            bizDiversification:   'Not permitted'
        }
    },

    TH: {
        entity: {
            legalEntity:          'Yes (must register as DASP in Thailand)',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes (requires SEC and BOT approval)',
            complianceOfficer:    'Yes (mandatory CCO directly reporting to SEC)'
        },
        financial: {
            minCapital:           'THB 50,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'THB / USD',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'THB 500,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '5 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (SEC / BOT)',
            marketAccess:         'Thailand (domestic)',
            bizDiversification:   'Not specified'
        }
    },

    PH: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Min. 1 resident director',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'PHP 500,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'PHP / USD',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Custody',
            interestToHolders:    'No',
            ringFencing:          'Medium'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'PHP 50,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Weekly',
            attestationFreq:     'Quarterly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '10 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+2',
            redemptionThreshold:  'No',
            redemptionFees:       'Yes (~0.5% fee)',
            fiatRamp:             'Yes (BSP VASP licensed)'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (BSP)',
            marketAccess:         'Philippines (domestic only)',
            bizDiversification:   'Not specified'
        }
    },

    /* ════════════════════ CIS ════════════════════ */

    AM: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No',
            localOps:             '1 director',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'AMD 50,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'Yes'
        },
        reserve: {
            pegCurrency:          'AMD / USD / EUR',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Custody',
            interestToHolders:    'No',
            ringFencing:          'Medium'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'AMD 300,000',
            blacklist:    'Yes',
            txLimits:     'AMD 300,000'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '3 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (CBA)',
            marketAccess:         'Armenia (domestic)',
            bizDiversification:   'Limited (payments and custody only; large-scale trading restricted)'
        }
    },

    KZ: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'USD 200,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'KZT / USD / EUR / CNY',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'USD 10,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '5 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (AIFC Specialized Zone)',
            marketAccess:         'Kazakhstan (AIFC Zone) + Cross-border (Eurasian)',
            bizDiversification:   'Categorical (banking, exchange, custody, RWA tokenization, cross-border payments)'
        }
    },

    /* ════════════════════ EUROPE ════════════════════ */

    /* EU / MiCA block — all use _MICA */
    EU: _MICA,
    DE: _MICA,
    FR: _MICA,
    NL: _MICA,
    IT: _MICA,
    ES: _MICA,
    AT: _MICA,
    BE: _MICA,
    BG: _MICA,
    HR: _MICA,
    CY: _MICA,
    CZ: _MICA,
    LT: _MICA,
    MT: _MICA,
    SK: _MICA,
    SI: _MICA,
    LV: _MICA,
    DK: _MICA,
    EE: _MICA,
    FI: _MICA,
    GR: _MICA,
    HU: _MICA,
    IS: _MICA,
    IE: _MICA,
    LU: _MICA,
    NO: _MICA,
    PL: _MICA,
    PT: _MICA,
    RO: _MICA,
    SE: _MICA,

    CH: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No',
            localOps:             '1 director',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'CHF 200,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'Multi-fiat (CHF / USD / EUR / GBP + G10)',
            eligibleAssets:       'Full cash or highly liquid assets',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'CHF 10,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '5 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (FINMA)',
            marketAccess:         'Switzerland + Cross-border',
            bizDiversification:   'Categorical (banking, custody, payments; lending/leverage prohibited)'
        }
    },

    GB: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No',
            localOps:             '1 director',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'GBP 350,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'Yes'
        },
        reserve: {
            pegCurrency:          'GBP / USD / EUR (single fiat peg)',
            eligibleAssets:       'Min. 40% central bank deposits; remainder high-quality bonds',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'GBP 10,000',
            blacklist:    'Yes',
            txLimits:     'Yes'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '3 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (FCA)',
            marketAccess:         'UK + Cross-border',
            bizDiversification:   'Categorical (banking, custody, exchange, payments)'
        }
    },

    TR: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'Yes',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'TRY 50,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'TRY / USD / EUR',
            eligibleAssets:       '100% cash or bank deposits',
            legalSegregation:     'Custody',
            interestToHolders:    'No',
            ringFencing:          'Medium'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'TRY 50,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Weekly',
            attestationFreq:     'Quarterly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '10 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+2',
            redemptionThreshold:  'No',
            redemptionFees:       'Yes',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (BDDK / MASAK)',
            marketAccess:         'Turkey (domestic only)',
            bizDiversification:   'Categorical (banking, exchange, custody; cross-border sales restricted)'
        }
    },

    /* ════════════════════ MENA ════════════════════ */

    AE: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'AED 15,000,000',
            dynamicCapital:       'Yes',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'AED / USD / EUR',
            eligibleAssets:       '100% cash or UAE-approved bank deposits',
            legalSegregation:     'Statutory Trust',
            interestToHolders:    'No',
            ringFencing:          'High'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'USD 10,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Daily',
            attestationFreq:     'Monthly',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '5 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+1',
            redemptionThreshold:  'No',
            redemptionFees:       'No',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (CBUAE / VARA)',
            marketAccess:         'UAE (nationwide) + Cross-border',
            bizDiversification:   'Categorical (banking, exchange, custody, cross-border payments, RWA tokenization)'
        }
    },

    /* ════════════════════ SUB-SAHARAN AFRICA ════════════════════ */

    MU: {
        entity: {
            legalEntity:          'Yes',
            directorsResidency:   'No',
            localOps:             '2 directors',
            bgCheck:              'Yes',
            complianceOfficer:    'Yes'
        },
        financial: {
            minCapital:           'MUR 500,000',
            dynamicCapital:       'No',
            issuanceSensitivity:  'No'
        },
        reserve: {
            pegCurrency:          'MUR / USD / EUR / GBP',
            eligibleAssets:       'Min. 70% cash or near-cash',
            legalSegregation:     'Custody',
            interestToHolders:    'No',
            ringFencing:          'Medium'
        },
        operational: {
            kyc: 'Yes', aml: 'Yes', cft: 'Yes', kyt: 'Yes',
            travelRule:   'USD 10,000',
            blacklist:    'Yes',
            txLimits:     'No'
        },
        transparency: {
            disclosureFreq:      'Monthly (reserve sufficiency)',
            attestationFreq:     'Quarterly (third-party)',
            annualAudit:         'Yes',
            reserveAudit:        'Yes',
            onChainRecon:        'Yes',
            mandatoryTimeline:   '7 Working Days'
        },
        technology: {
            smartContractAudit:  'Yes',
            keyManagement:       'Yes',
            dataPrivacy:         'Yes',
            disasterRecovery:    'Yes',
            interoperability:    'Yes'
        },
        efficiency: {
            redemptionRight:      'Yes',
            redemptionTimeline:   'T+2',
            redemptionThreshold:  'No',
            redemptionFees:       'Yes',
            fiatRamp:             'Yes'
        },
        commercial: {
            licensingStatus:      'Framework Enacted (FSC Mauritius)',
            marketAccess:         'Mauritius + Cross-border',
            bizDiversification:   'Not specified'
        }
    }
};
