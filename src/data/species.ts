import type { SpeciesRecord, ToxinFamily } from "@/types/venom";

export const TOXIN_FAMILIES: readonly {
  code: ToxinFamily;
  label: string;
  description: string;
}[] = [
  {
    code: "3FTx",
    label: "Three-finger toxins",
    description:
      "Non-enzymatic elapid neurotoxins and cytotoxins acting on postsynaptic receptors or cell membranes.",
  },
  {
    code: "PLA2",
    label: "Phospholipase A2",
    description:
      "Enzymatic and neurotoxic/myotoxic/anticoagulant proteins prominent in both Elapidae and Viperidae.",
  },
  {
    code: "SVMP",
    label: "Snake venom metalloproteinases",
    description:
      "Zinc-dependent proteases (PI–PIV classes) driving hemorrhage, ECM degradation, and coagulopathy.",
  },
  {
    code: "SVSP",
    label: "Snake venom serine proteases",
    description:
      "Thrombin-like and coagulation-factor-activating enzymes affecting hemostasis.",
  },
  {
    code: "CRISP",
    label: "Cysteine-rich secretory proteins",
    description:
      "Channel-blocking proteins present as minor to moderate components across snake lineages.",
  },
  {
    code: "CTL",
    label: "C-type lectins / snaclecs",
    description:
      "Platelet-modulating and coagulation-interfering lectin-like proteins.",
  },
  {
    code: "Kunitz",
    label: "Kunitz-type inhibitors",
    description:
      "Protease inhibitors and potassium-channel-blocking dendrotoxins.",
  },
] as const;

export const SEARCH_SYNONYMS: Record<string, string[]> = {
  "three-finger": ["3ftx"],
  "three finger": ["3ftx"],
  neurotoxin: ["3ftx", "pla2", "bungarotoxin", "crotoxin"],
  cytotoxin: ["3ftx", "cytotoxic"],
  phospholipase: ["pla2"],
  metalloproteinase: ["svmp"],
  metalloprotease: ["svmp"],
  "serine protease": ["svsp"],
  lectin: ["ctl"],
  kunitz: ["kunitz", "dendrotoxin"],
  antivenom: ["antivenom", "antivenin", "serum", "polyspecific", "polyvalent"],
  antivenin: ["antivenom", "antivenin"],
  cobra: ["naja", "ophiophagus"],
  viper: ["viperidae", "daboia", "echis", "bitis", "bothrops", "hypnale", "calloselasma"],
  krait: ["bungarus"],
  "sea snake": ["hydrophis"],
  rattlesnake: ["crotalus"],
  taipan: ["oxyuranus"],
  "pit viper": ["viperidae", "bothrops", "calloselasma", "hypnale"],
  "brown snake": ["pseudonaja"],
  spitting: ["nigricollis"],
  coagulopathy: ["coagulopathy", "procoagulant", "anticoagulant", "hemorrhage"],
  paralysis: ["paralysis", "neurotoxic", "neurotoxicity", "neuromuscular"],
};

export const SPECIES_DB: readonly SpeciesRecord[] = [
  {
    id: "naja_naja",
    name: "Naja naja",
    common: "Indian cobra, spectacled cobra",
    family: "Elapidae",
    regions: ["India", "Sri Lanka", "Pakistan"],
    fams: ["3FTx", "PLA2", "CRISP", "SVMP"],
    full: true,
    summary:
      "One of India’s “Big Four” medically important snakes. Venom is dominated by three-finger toxins, with composition that varies between populations.",
    distribution:
      "Found across most of India except the northeastern states; also reported from Sri Lanka and Pakistan. Co-occurs with Naja kaouthia in the northern Gangetic plain.",
    composition: [
      {
        population: "Sri Lanka",
        finding:
          "Three-finger toxins make up 72.19% of venom proteins and 87.54% of toxin transcript expression.",
        sourceId: "S1",
      },
      {
        population: "India vs Sri Lanka",
        finding:
          "3FTx dominant (cytotoxin subtype predominant), then PLA2, CRISP, SVMP and others. Postsynaptic neurotoxins first identified in the Sri Lankan venom.",
        sourceId: "S2",
      },
      {
        population: "India (genus-wide)",
        finding:
          "Naja naja, N. oxiana and N. kaouthia profiled; PLA2 neutralization poor for venoms far from the immunizing venom source.",
        sourceId: "S4",
      },
      {
        population: "Pakistan",
        finding: "Comparative proteomics of N. naja and N. oxiana.",
        sourceId: "S5",
      },
      {
        population: "Big Four comparison",
        finding:
          "3FTx and PLA2 in both cobra and krait; more SVMPs in N. naja than in B. caeruleus.",
        sourceId: "S6",
      },
    ],
    genome:
      "Near-chromosomal assembly (scaffold N50 223.35 Mb); 23,248 protein-coding genes, 12,346 expressed in venom gland; 139 toxin genes from 33 families; 19 venom-gland-specific toxin genes proposed as the core venom. [S3]",
    clinical:
      "Systemic neuromuscular paralysis plus local effects. (Detailed symptom list still to be added.)",
    antivenom: [
      "Indian polyvalent antivenom is made from the Big Four venoms.",
      "VINS polyvalent antivenom bound all toxins from Indian and Sri Lankan venoms, but more avidly to the Indian venom.",
      "Venoms richer in neurotoxins appear less effectively neutralized by marketed Indian antivenoms.",
      "Cross-population PLA2 neutralization is a known gap.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Elucidating venom diversity in Sri Lankan spectacled cobra: transcriptomics, proteomics, neutralization. Toxins 2021;13:558",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8402536",
      },
      {
        id: "S2",
        citation:
          "Comparative venomics of N. naja from India and Sri Lanka, with antivenomics. J Proteomics 2016;132:131-43 (PMID 26506536)",
        url: "https://pubmed.ncbi.nlm.nih.gov/26506536/",
      },
      {
        id: "S3",
        citation:
          "Suryamohan K et al. The Indian cobra reference genome and transcriptome. Nat Genet 2020;52:106-117 (PMID 31907489)",
        url: "https://pubmed.ncbi.nlm.nih.gov/31907489/",
      },
      {
        id: "S4",
        citation:
          "Deka A et al. Multilevel comparison of Indian Naja venoms and cross-reactivity with polyvalent antivenoms. Toxins 2023;15:258",
        url: "https://www.mdpi.com/2072-6651/15/4/258",
      },
      {
        id: "S5",
        citation: "Comparative proteomics of Pakistani N. naja and N. oxiana",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7690644",
      },
      {
        id: "S6",
        citation:
          "Choudhury M et al. Proteomic profiles of Indian cobra and common krait venoms (journal and year to confirm)",
        url: "https://core.ac.uk/download/127676206.pdf",
      },
      {
        id: "S7",
        citation:
          "Ontogenetic venom variation in D. russelii and N. naja. BMC Biol 2024",
        url: "https://link.springer.com/article/10.1186/s12915-024-01960-8",
      },
    ],
  },
  {
    id: "b_caeruleus",
    name: "Bungarus caeruleus",
    common: "Common krait",
    family: "Elapidae",
    regions: ["India", "Sri Lanka", "Pakistan"],
    fams: ["PLA2", "3FTx"],
    full: true,
    summary:
      "One of India’s Big Four, responsible for the second-highest number of snakebite deaths there. Venom is mainly presynaptic neurotoxins causing paralysis, and bites are often painless, which delays diagnosis.",
    distribution:
      "Widely distributed across India; shares range with look-alike kraits such as Bungarus sindanus in southeastern Pakistan and western India. Venoms studied from India, Sri Lanka and Pakistan.",
    composition: [
      {
        population: "Sri Lanka",
        finding:
          "PLA2 makes up 64.5% of venom proteins, with at least 4.6% presynaptic β-bungarotoxin A-chains.",
        sourceId: "S2",
      },
      {
        population: "Southern India",
        finding: "57 proteins from 12 venom protein families identified.",
        sourceId: "S1",
      },
      {
        population: "Big Four comparison",
        finding:
          "PLA2 and 3FTx in both krait and cobra; acetylcholinesterase and hyaluronidase found in krait venom.",
        sourceId: "S3",
      },
      {
        population: "Southern India (cryptic species)",
        finding:
          "A newly described krait, Bungarus romulusi, has a strongly contrasting venom profile from western Indian kraits.",
        sourceId: "S4",
      },
      {
        population: "Eight Indian populations",
        finding:
          "Considerable variation in composition, function and pharmacology between populations.",
        sourceId: "S5",
      },
    ],
    clinical:
      "Neuromuscular paralysis; envenoming is often painless with minimal local signs, so diagnosis is delayed.",
    antivenom: [
      "Commercial Indian antivenoms are made against B. caeruleus only; other kraits are treated with the Big Four product.",
      "VINS polyvalent antivenom neutralized Sri Lankan and Indian venoms to a comparable extent; Pakistani venom was only moderately neutralized (0.3 mg venom per ml).",
      "Antivenom recognized large proteins (>45 kDa) better than small PLA2 and 3FTx toxins (<15 kDa).",
      "A 2024 study found poor neutralizing potency of Indian antivenoms against most krait populations.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Patra A, Chanda A, Mukherjee A. Quantitative proteomics of Southern India common krait venom and immune-profiling against antivenom. Expert Rev Proteomics 2019;16:457-469 (PMID 31002271)",
        url: "https://pubmed.ncbi.nlm.nih.gov/31002271/",
      },
      {
        id: "S2",
        citation:
          "Krait venomics and VINS antivenom neutralization, Sri Lanka, India and Pakistan (PMID 28476572)",
        url: "https://www.pubmed.gov/28476572/",
      },
      {
        id: "S3",
        citation:
          "Choudhury M et al. Proteomic profiles of Indian cobra and common krait venoms",
        url: "https://core.ac.uk/download/127676206.pdf",
      },
      {
        id: "S4",
        citation:
          "A cryptic krait species, Bungarus romulusi, with comparative venom proteomics and transcriptomics",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7832344",
      },
      {
        id: "S5",
        citation:
          "Rashmi U et al. Elusive elapids: biogeographic venom variation in Indian kraits. Front Pharmacol 2024;15:1443073",
        url: "https://doi.org/10.3389/fphar.2024.1443073",
      },
    ],
  },
  {
    id: "d_russelii",
    name: "Daboia russelii",
    common: "Russell’s viper",
    family: "Viperidae",
    regions: ["India", "Sri Lanka", "South Asia"],
    fams: ["PLA2", "SVMP", "SVSP", "CTL", "Kunitz"],
    full: true,
    summary:
      "Near pan-India distribution and arguably India’s deadliest snake. Venom composition and clinical picture vary by region, and antivenom is raised from southern Indian venom.",
    distribution:
      "Widespread across South Asia (Pakistan, India, Bangladesh, Nepal, Sri Lanka, Bhutan). In India it occurs in all biogeographic zones except the Trans-Himalayas, most of the Northeast and the islands.",
    composition: [
      {
        population: "Across South Asia",
        finding:
          "PLA2 is the most abundant toxin family across geographic boundaries.",
        sourceId: "S5",
      },
      {
        population: "South India",
        finding:
          "Neurotoxic PLA2 contributes about 30% of the proteome.",
        sourceId: "S4",
      },
      {
        population: "Kerala vs Tamil Nadu",
        finding:
          "52 proteins from 14 families (Irula) versus 61 from 17 families (Western Ghats).",
        sourceId: "S4",
      },
      {
        population: "Adults",
        finding:
          "PLA2 20.4%, C-type lectin 20.2%, SVSP 15%, Kunitz 13.3%, SVMP 11.4%.",
        sourceId: "S3",
      },
      {
        population: "Neonates and juveniles",
        finding: "PLA2 about 39-44% and SVSP about 39%.",
        sourceId: "S3",
      },
      {
        population: "Sri Lanka vs India",
        finding:
          "Venom proteomes compared to test Indian antivenom on Sri Lankan venom.",
        sourceId: "S1",
      },
    ],
    clinical:
      "Hemostatic derangement with coagulopathy, internal hemorrhage, shock and organ failure; neurotoxicity, capillary leak, myotoxicity and acute kidney injury reported in some regions.",
    antivenom: [
      "Indian polyvalent antivenoms are raised against the Big Four, with Russell’s viper venom from southern India.",
      "Commercial antivenom showed similar potency against most Indian populations, but efficacy against the north Indian population was lacking.",
      "Region-specific venoms may need to be added to the immunization mix.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Faisal T et al. Proteomics, toxicity and antivenom neutralization of Sri Lankan and Indian Russell’s viper venoms. J Venom Anim Toxins 2021 (PMID 33995514)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8092856",
      },
      {
        id: "S2",
        citation:
          "Biogeographic venom variation in Russell’s viper and preclinical inefficacy of antivenom in snakebite hotspots",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7993602",
      },
      {
        id: "S3",
        citation:
          "Ontogenetic venom variation in D. russelii and N. naja. BMC Biol 2024",
        url: "https://link.springer.com/article/10.1186/s12915-024-01960-8",
      },
      {
        id: "S4",
        citation:
          "Comparative proteomics of Russell’s viper venom from two regions of South India. Int J Mol Sci 2025;26:9734",
        url: "https://www.mdpi.com/1422-0067/26/19/9734",
      },
      {
        id: "S5",
        citation:
          "Review of Russell’s viper classification and proteomic variation. Arch Toxicol 2024",
        url: "https://link.springer.com/10.1007/s00204-024-03849-5",
      },
    ],
  },
  {
    id: "e_carinatus",
    name: "Echis carinatus",
    common: "Saw-scaled viper",
    family: "Viperidae",
    regions: ["India", "Sri Lanka", "Middle East"],
    fams: ["SVMP"],
    full: true,
    summary:
      "A Big Four species and a category I medically important snake in India. Two subspecies occur there: E. c. carinatus (peninsular India) and E. c. sochureki (northwest India). Indian polyvalent antivenom performs poorly against the northwestern form.",
    distribution:
      "Found from Sri Lanka to eastern Iraq. E. c. carinatus is confined to peninsular India; E. c. sochureki occurs in the arid northwest, including Rajasthan.",
    composition: [
      {
        population: "E. c. sochureki, Rajasthan",
        finding:
          "148-174 toxin isoforms from 21-25 families in 22 snakes; high abundance of SVMPs, especially class III.",
        sourceId: "S4",
      },
      {
        population: "E. c. carinatus, southern India",
        finding:
          "First tandem-MS proteome, correlated with pharmacology and clinical features of envenoming.",
        sourceId: "S1",
      },
      {
        population: "E. c. carinatus",
        finding:
          "First venom gland transcriptome and proteotranscriptomic profile.",
        sourceId: "S3",
      },
      {
        population: "Tamil Nadu, Goa, Rajasthan",
        finding:
          "Compositional differences between three Indian populations.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "Indian polyvalent antivenom (IPAV) recognition was poor at low antivenom concentrations.",
      "SVMP classes II and III were poorly recognized in all E. c. sochureki venoms, and neutralization of procoagulant activity was poor.",
      "Authors call for regionally specific antivenoms.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Patra A et al. Proteomics and antivenomics of Echis carinatus carinatus venom. Sci Rep 2017;7:17119 (PMID 29215036)",
        url: "https://pubmed.ncbi.nlm.nih.gov/29215036/",
      },
      {
        id: "S2",
        citation:
          "Comparative proteomics of geographically distinct saw-scaled viper venoms from India. Toxicon X 2020;7:100048",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7322182",
      },
      {
        id: "S3",
        citation:
          "Explaining Echis: proteotranscriptomic profiling of E. c. carinatus venom. Toxins 2025;17:353",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12298760/",
      },
      {
        id: "S4",
        citation:
          "Venom proteome and immunorecognition profile of E. c. sochureki from northwestern India. Toxins 2026;18:54",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12845857/",
      },
    ],
  },
  {
    id: "o_hannah",
    name: "Ophiophagus hannah",
    common: "King cobra",
    family: "Elapidae",
    regions: ["Southeast Asia", "India", "South China"],
    fams: ["3FTx", "SVMP", "CRISP", "PLA2", "Kunitz"],
    full: true,
    summary:
      "The world’s largest venomous snake and the only species in its genus. Envenoming is highly lethal, mainly neurotoxic with local tissue damage, and a genome is available.",
    distribution:
      "Widely distributed across the Indian subcontinent, Southeast Asia and southern China.",
    composition: [
      {
        population: "Malaysia",
        finding:
          "23 toxin families identified; 3FTx and SVMP have the most diverse isoforms; neurotoxins are the major 3FTx.",
        sourceId: "S2",
      },
      {
        population: "Indonesia (Bali), proteome",
        finding:
          "UniProt lists these families: 3FTx, SVMP, CRISP, PLA2, cobra venom factor, VEGF, LAAO, natriuretic peptide, PDE, vespryn, kallikrein, Kunitz.",
        sourceId: "S4",
      },
      {
        population: "Variation",
        finding:
          "Venom proteomes reported in different studies show marked discrepancies in detail.",
        sourceId: "S3",
      },
    ],
    genome:
      "Draft genome of an Indonesian male; haploid size 1.36-1.59 Gbp; 12 venom toxin gene families annotated. The accessory venom gland expresses toxins very differently from the main gland.",
    clinical:
      "Neurotoxicity paralysing respiratory muscles, leading to rapid death if untreated.",
    antivenom: [
      "Neurotoxins differ from those of Naja kaouthia, consistent with poor cross-neutralization by N. kaouthia antivenom.",
      "The Malaysian study disputes the use of Naja cobra antivenoms for king cobra envenoming.",
      "Antivenom availability and efficacy are limited.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Vonk FJ et al. The king cobra genome reveals dynamic gene evolution in the snake venom system. PNAS 2013;110:20651-20656 (PMID 24297900)",
        url: "https://pubmed.ncbi.nlm.nih.gov/24297900/",
      },
      {
        id: "S2",
        citation:
          "Tan CH et al. Venom-gland transcriptome and venom proteome of the Malaysian king cobra. BMC Genomics 2015",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4566206/",
      },
      {
        id: "S3",
        citation:
          "King Cobra and snakebite envenomation: natural history and medical importance. J Venom Anim Toxins",
        url: "https://www.scielo.br/j/jvatitd/a/tnKHcGZwX545Py4xBNDR7Wt/?lang=en",
      },
      {
        id: "S4",
        citation: "VenomZone: Ophiophagus hannah (UniProt taxid 8665)",
        url: "https://venomzone.expasy.org/1796",
      },
    ],
  },
  {
    id: "n_kaouthia",
    name: "Naja kaouthia",
    common: "Monocled cobra",
    family: "Elapidae",
    regions: ["Northeast India", "Bangladesh", "Southeast Asia"],
    fams: ["3FTx", "PLA2"],
    full: true,
    summary:
      "A category I medically important cobra of the eastern Indian subcontinent and Indochina. Venom is rich in neurotoxins and differs between countries, so region-specific antivenoms are advised.",
    distribution:
      "Eastern and northeastern India, Nepal, Bangladesh, Myanmar, Thailand, Vietnam, Malaysia and southern China. Co-occurs with Naja naja in the northern Gangetic plain.",
    composition: [
      {
        population: "Thailand (proteome)",
        finding:
          "38 proteins identified or assigned to families, including 3FTx, PLA2 and several minor families.",
        sourceId: "S1",
      },
      {
        population: "Thailand vs Malaysia",
        finding:
          "Long-chain neurotoxin is about 33% in Thai venom versus about 4% in Malaysian.",
        sourceId: "S2",
      },
      {
        population: "Malaysia vs Thailand (transcriptome)",
        finding: "α-neurotoxins make up about 80% of toxin expression.",
        sourceId: "S2",
      },
      {
        population: "India",
        finding:
          "Less compositional variation among N. kaouthia than among N. naja.",
        sourceId: "S3",
      },
    ],
    antivenom: [
      "Commercial polyvalent antivenom did not effectively neutralize the lethality and toxicity of several N. kaouthia venom samples.",
      "A human IgG response study found weaker responses to the key α-neurotoxins and no neutralization.",
      "Thai N. kaouthia monovalent antivenom cross-neutralizes the related N. sumatrana to varying degrees.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Snake venomics of monocled cobra and human IgG response against venom toxins. Toxicon 2015;99:23-35 (PMID 25771242)",
        url: "https://pubmed.ncbi.nlm.nih.gov/25771242/",
      },
      {
        id: "S2",
        citation:
          "Tan et al. Comparative venom gland transcriptomics of N. kaouthia from Malaysia and Thailand. PeerJ 2017;5:e3142",
        url: "https://peerj.com/articles/3142",
      },
      {
        id: "S3",
        citation:
          "Deka A et al. Multilevel comparison of Indian Naja venoms. Toxins 2023;15:258",
        url: "https://www.mdpi.com/2072-6651/15/4/258",
      },
      {
        id: "S4",
        citation:
          "DST: region-specific antivenoms can improve treatment of monocled cobra bites",
        url: "https://dst.gov.in/region-specific-antivenoms-can-improve-treatment-monocled-cobra-bites",
      },
    ],
  },
  {
    id: "d_polylepis",
    name: "Dendroaspis polylepis",
    common: "Black mamba",
    family: "Elapidae",
    regions: ["Kenya", "South Africa", "Sub-Saharan Africa"],
    fams: ["Kunitz", "3FTx"],
    full: true,
    summary:
      "A terrestrial mamba of sub-Saharan Africa, regarded as the most dangerous snake in Africa. Venom is predominantly neurotoxic, with fast onset and severe symptoms.",
    distribution:
      "Endemic to sub-Saharan Africa, from savannas to dense forests. Venom studied from Eastern Africa, Kenya and South Africa.",
    composition: [
      {
        population: "Eastern Africa (proteome)",
        finding:
          "40 proteins and adenosine identified; most abundant are Kunitz-type inhibitors (including dendrotoxins) and α-neurotoxins and other 3FTx.",
        sourceId: "S1",
      },
      {
        population: "Top-down venomics",
        finding:
          "At least 268 protein species in black mamba venom, with a few toxin families dominating.",
        sourceId: "S2",
      },
      {
        population: "Nine African venoms",
        finding:
          "Dendroaspis venoms are dominated by three-finger toxins and Kunitz-type proteins.",
        sourceId: "S3",
      },
      {
        population: "Notable toxins",
        finding:
          "Mambalgins, fasciculins and dendrotoxins have therapeutic research interest.",
        sourceId: "S4",
      },
    ],
    clinical: "Rapid onset and severe neurotoxic manifestations.",
    antivenom: [
      "Polyspecific antivenoms made in South Africa and India both neutralized the venom, with different potencies.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Black mamba venom proteome and antivenom immunoprofiling (PMID 25688917)",
        url: "https://www.pubmed.gov/25688917/",
      },
      {
        id: "S2",
        citation:
          "Petras D et al. Top-down venomics of the green and black mamba. J Proteomics 2016;146:148-164",
        url: "https://archive.lstmed.ac.uk/5991",
      },
      {
        id: "S3",
        citation:
          "Redureau D et al. Nine medically important African snake venoms. Toxins 2025;17:243",
        url: "https://doi.org/10.3390/toxins17050243",
      },
      {
        id: "S4",
        citation:
          "Review: mambalgins, fasciculins and dendrotoxins. Int J Mol Sci 2025;26:9895 (PMID 41155192)",
        url: "https://pubmed.ncbi.nlm.nih.gov/41155192/",
      },
    ],
  },
  {
    id: "c_atrox",
    name: "Crotalus atrox",
    common: "Western diamondback",
    family: "Viperidae",
    regions: ["North America"],
    fams: ["SVMP", "SVSP", "PLA2"],
    full: true,
    summary:
      "A rattlesnake with one of the largest venom metalloproteinase gene families known. Its venom is hemorrhagic, and it also carries a serum protein that inhibits its own SVMPs.",
    distribution:
      "Widely distributed; the venom protein MPO1 is completely absent from some animals, most often those from the western part of the range.",
    composition: [
      {
        population: "Major families",
        finding:
          "L-amino acid oxidases, PLA2, serine proteinases and metalloproteinases.",
        sourceId: "S4",
      },
      {
        population: "Metalloproteinases",
        finding: "About half of venom protein by weight.",
        sourceId: "S1",
      },
      {
        population: "Population variation",
        finding:
          "MPO1 absent in some individuals; most other venom proteins vary little.",
        sourceId: "S3",
      },
    ],
    genome:
      "The SVMP family expanded from a single adam28 gene to as many as 31 tandem genes. The serum protein FETUA-3 binds about 20 SVMPs and inhibits their activity.",
    antivenom: [
      "CroFab (ovine Fab) is made from venoms of C. scutulatus, A. piscivorus, C. adamanteus and C. atrox.",
      "Anavip (equine F(ab’)2) uses Bothrops asper and Crotalus durissus venoms.",
      "These are the only antivenoms available for North American Viperidae bites.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "A broad spectrum venom metalloproteinase autoinhibitor in C. atrox. PNAS 2022;119:e2214880119 (PMID 36508672)",
        url: "https://pubmed.ncbi.nlm.nih.gov/36508672/",
      },
      {
        id: "S2",
        citation:
          "Origin and diversification of a novel protein family in venomous snakes (PMID 32366667)",
        url: "https://pubmed.ncbi.nlm.nih.gov/32366667/",
      },
      {
        id: "S3",
        citation:
          "Dowell NL et al. Loss of a major venom toxin gene in a Western Diamondback population. PLoS ONE 2025",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12225875/",
      },
      {
        id: "S4",
        citation:
          "Anti-disintegrin neutralization of C. atrox venom; antivenoms in North America",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8066378",
      },
    ],
  },
  {
    id: "b_asper",
    name: "Bothrops asper",
    common: "Terciopelo",
    family: "Viperidae",
    regions: ["Costa Rica", "Colombia", "Central America", "South America"],
    fams: ["SVMP", "PLA2", "SVSP"],
    full: true,
    summary:
      "The clinically most important snake in Central America and northern South America, responsible for an estimated 50-80% of snakebites. Venom changes with geography and age.",
    distribution:
      "Central America and northern South America; studied in Caribbean and Pacific populations of Costa Rica and in south-western Colombian lineages.",
    composition: [
      {
        population: "Costa Rica, neonate vs adult",
        finding:
          "Shift from PIII-SVMP-rich to PI-SVMP-rich venom with age, and a different set of PLA2s in adults.",
        sourceId: "S1",
      },
      {
        population: "Caribbean vs Pacific",
        finding:
          "Venom protein similarity between the two populations may be around 52%.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "Antivenoms made in Colombia (INS-COL, PROBIOL) and Costa Rica (ICP) effectively neutralized the lethality and major toxic activities of south-western Colombian B. asper lineage venoms; clinical testing is still pending.",
      "Costa Rican monospecific antivenoms raised against the Caribbean population were effective against the Pacific population.",
      "Pooled venoms from both regions are recommended for antivenom production.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Snake venomics of B. asper: geographic, individual and ontogenetic variations. J Proteome Res 2008;7:3556-71 (PMID 18557640)",
        url: "https://pubmed.ncbi.nlm.nih.gov/18557640/",
      },
      {
        id: "S2",
        citation:
          "Studies on the venom proteome of B. asper: perspectives and applications. Toxicon 2009;54:938-48 (PMID 19539636)",
        url: "https://pubmed.ncbi.nlm.nih.gov/19539636/",
      },
      {
        id: "S3",
        citation:
          "Antivenomics and in vivo efficacy of six Latin American antivenoms against SW Colombian B. asper lineages",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7877754",
      },
      {
        id: "S4",
        citation:
          "Gutiérrez JM et al. Impact of regional variation in B. asper venom on antivenom design. J Proteome Res 2010",
        url: "https://doi.org/10.1021/pr9009518",
      },
    ],
  },
  {
    id: "b_arietans",
    name: "Bitis arietans",
    common: "Puff adder",
    family: "Viperidae",
    regions: ["Nigeria", "Tanzania", "South Africa", "Arabian Peninsula"],
    fams: ["SVMP", "SVSP", "PLA2", "CTL"],
    full: true,
    summary:
      "Widespread across sub-Saharan Africa and the Arabian Peninsula and a leading cause of snakebite there. Venom is potently cytotoxic, causing pain, swelling, blistering and necrosis.",
    distribution: "Sub-Saharan Africa and parts of the Arabian Peninsula.",
    composition: [
      {
        population: "Main families",
        finding: "SVMPs, SVSPs, PLA2s and C-type lectin-like proteins.",
        sourceId: "S1",
      },
      {
        population: "Nigeria (proteome)",
        finding:
          "Serine proteases 22.31% and metalloproteinases 21.06% of venom proteins.",
        sourceId: "S2",
      },
      {
        population: "Nigeria, Tanzania, South Africa",
        finding:
          "Distinct venom gland transcriptomes, proteomes and functional activity in the three regions.",
        sourceId: "S1",
      },
    ],
    antivenom: [
      "Variation between regions does not appear to substantially affect in vitro efficacy of three African polyvalent antivenoms (SAIMR, EchiTAb-Plus, Fav-Afrique).",
      "SAIMR antivenom prevented cytotoxicity in muscle cells but did not block some other in vitro effects.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Intraspecific venom variation in the puff adder. PLoS Negl Trop Dis 2024;18:e0012570",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11524477/",
      },
      {
        id: "S2",
        citation:
          "Dingwoke EJ et al. Venom proteomics of Nigerian Echis ocellatus and Bitis arietans. Biochem Biophys Rep 2021;28:101164",
        url: "https://doi.org/10.1016/j.bbrep.2021.101164",
      },
      {
        id: "S3",
        citation:
          "In vitro toxic effects of puff adder venom and neutralization by antivenom. Toxins 2014;6:1586",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4052254/",
      },
      {
        id: "S4",
        citation:
          "African adders: characterization of three Bitis venoms and their neutralization. PLoS Negl Trop Dis 2015",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4340965/",
      },
    ],
  },
  {
    id: "n_nigricollis",
    name: "Naja nigricollis",
    common: "Black-necked spitting cobra",
    family: "Elapidae",
    regions: ["Nigeria", "West Africa"],
    fams: ["3FTx", "PLA2"],
    full: true,
    summary:
      "A West African spitting cobra. Venom is rich in three-finger toxins and PLA2, and its anticoagulant effect is driven by PLA2.",
    distribution:
      "Studied from Nigeria; African spitting cobras (N. nigricollis, N. katiensis, N. nubiae, N. mossambica, N. pallida) share similar compositional trends.",
    composition: [
      {
        population: "Nigeria (proteome)",
        finding:
          "3FTx 41% and PLA2 37% of venom proteins, across 12 protein families.",
        sourceId: "S1",
      },
      {
        population: "African spitting cobras",
        finding:
          "Venomics of five species showed similar compositional trends.",
        sourceId: "S2",
      },
      {
        population: "Coagulation",
        finding:
          "Anticoagulant activity is mediated by PLA2 and reduced by varespladib, but not by marimastat.",
        sourceId: "S3",
      },
    ],
    antivenom: [
      "EchiTAb-Plus-ICP (made from Nigerian E. ocellatus, B. arietans and N. nigricollis venoms) neutralized dermonecrotic and PLA2 activities of all African Naja venoms tested.",
      "It eliminated lethality of N. nigricollis, N. mossambica and N. pallida venoms, but not N. nubiae or N. katiensis.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Dingwoke EJ et al. Proteomic analysis of three medically important Nigerian Naja venoms. Toxicon 2021;197:24-32",
        url: "https://doi.org/10.1016/j.toxicon.2021.03.014",
      },
      {
        id: "S2",
        citation:
          "Snake venomics of African spitting cobras and EchiTAb-Plus-ICP cross-reactivity. J Proteome Res 2011;10:1266-80 (PMID 21171584)",
        url: "https://pubmed.ncbi.nlm.nih.gov/21171584/",
      },
      {
        id: "S3",
        citation:
          "Kazandjian TD et al. Anticoagulant activity of N. nigricollis venom is mediated by PLA2 toxins and inhibited by varespladib",
        url: "https://doaj.org/article/db8d99bd5e744e5c9a2b7c1cbd303297",
      },
    ],
  },
  {
    id: "b_multicinctus",
    name: "Bungarus multicinctus",
    common: "Many-banded krait",
    family: "Elapidae",
    regions: ["China", "Taiwan", "Southeast Asia"],
    fams: ["3FTx", "PLA2"],
    full: true,
    summary:
      "A medically important krait of East Asia, the deadliest snake in China by lethality of bite. Its lethal neurotoxins are the bungarotoxins.",
    distribution:
      "South China, Myanmar, Laos, northern Vietnam and Thailand; also Taiwan.",
    composition: [
      {
        population: "China and Taiwan",
        finding:
          "More than 90% of venom proteins are 3FTx (including α-neurotoxins) and PLA2 (including β-bungarotoxins).",
        sourceId: "S1",
      },
      {
        population: "Toxins",
        finding:
          "Four lethal neurotoxic components: α-, β-, γ- and κ-bungarotoxin; β-bungarotoxin joins a PLA2 subunit to a Kunitz-type subunit and acts presynaptically.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "China’s monovalent antivenom and Taiwan’s Neuro bivalent antivenom both reacted with both venoms; the monovalent product appeared more potent, likely due to its species specificity.",
      "The Chinese antivenin strongly recognized large venom fractions but only weakly recognized α- and γ-bungarotoxins.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Oh AMF et al. Proteomics and neutralization of B. multicinctus venom: China versus Taiwan. Comp Biochem Physiol C 2021",
        url: "https://eprints.um.edu.my/26613",
      },
      {
        id: "S2",
        citation:
          "Immunoreactivity and neutralization of Chinese B. multicinctus antivenin and anti-bungarotoxin antisera",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7728252/",
      },
    ],
  },
  {
    id: "o_scutellatus",
    name: "Oxyuranus scutellatus",
    common: "Coastal taipan",
    family: "Elapidae",
    regions: ["Australia", "Papua New Guinea"],
    fams: ["PLA2", "3FTx"],
    full: true,
    summary:
      "A medically important Australo-Papuan elapid whose bites cause potentially fatal neurotoxicity and venom-induced consumption coagulopathy.",
    distribution:
      "North-east coast of Australia (studied from Gladstone, Atherton Tableland, Cooktown, Saibai Island) and Papua New Guinea.",
    composition: [
      {
        population: "Versus inland taipan",
        finding:
          "PLA2 is higher in the coastal taipan (66% vs 47%) while 3FTx is lower (9% vs 33%).",
        sourceId: "S1",
      },
      {
        population: "13 snakes, 4 localities",
        finding:
          "Intra-specific variation was smaller than variation to other Australian elapids; three snakes almost lacked post-synaptic neurotoxins.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "bioCSL (Australia) and ICP (Costa Rica) taipan antivenoms both recognized all venom proteins from PNG O. scutellatus, with partial recognition of some components.",
      "For Australian venom, CSL antivenom showed stronger immunoreactivity.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Paz GG et al. Venom diversity of Australian taipans. Toxins 2025;17:488",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12567702/",
      },
      {
        id: "S2",
        citation:
          "Intra-specific venom variation in the Australian coastal taipan. Toxins 2020;12:485",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7472000",
      },
      {
        id: "S3",
        citation:
          "Antivenomic characterization of two antivenoms against taipan venom from PNG and Australia (PMID 25157124)",
        url: "https://pubmed.ncbi.nlm.nih.gov/25157124",
      },
    ],
  },
  {
    id: "p_textilis",
    name: "Pseudonaja textilis",
    common: "Eastern brown snake",
    family: "Elapidae",
    regions: ["Australia"],
    fams: ["3FTx", "PLA2", "Kunitz"],
    full: true,
    summary:
      "The predominant cause of snakebites in mainland Australia. Venom causes defibrination coagulopathy, renal failure and microangiopathic hemolytic anemia.",
    distribution: "Mainland Australia.",
    composition: [
      {
        population: "Proteome and transcriptome",
        finding:
          "Prothrombinase coagulation factors, textilotoxin PLA2 subunits, 3FTx, Kunitz inhibitor textilinin, SVMP, C-type lectins and CRISPs; a new coagulation factor 5a splice variant found.",
        sourceId: "S1",
      },
      {
        population: "12 individuals",
        finding:
          "Venom variation is high; captivity has limited effect on composition; nearby snakes have more similar profiles.",
        sourceId: "S2",
      },
      {
        population: "Adults vs hatchlings",
        finding:
          "Procoagulant activity is present in adults but absent in hatchlings.",
        sourceId: "S3",
      },
    ],
    antivenom: [
      "Because much antivenom is made from captive animals, the finding that captivity has limited effects on venom composition matters for antivenom production.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Viala VL et al. Venomics of the Australian eastern brown snake. Toxicon 2015;107:252-265 (PMID 26079951)",
        url: "https://doi.org/10.1016/j.toxicon.2015.06.005",
      },
      {
        id: "S2",
        citation:
          "Venom variation in captive and wild-caught eastern brown snakes (PMID 27240975)",
        url: "https://www.ncbi.nlm.nih.gov/pubmed/27240975",
      },
      {
        id: "S3",
        citation:
          "Ontogenetic shift in procoagulant toxins of Australian brown snakes",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13700484/",
      },
    ],
  },
  {
    id: "c_durissus",
    name: "Crotalus durissus",
    common: "South American rattlesnake",
    family: "Viperidae",
    regions: ["Brazil", "Argentina", "South America"],
    fams: ["PLA2", "SVMP"],
    full: true,
    summary:
      "Brazil’s most lethal rattlesnake. Venom is usually neurotoxic (Type II) and dominated by crotoxin, with notable variation between populations.",
    distribution:
      "Most of South America; in Brazil a single species with several subspecies (C. d. terrificus, collilineatus, cascavella, ruruima).",
    composition: [
      {
        population: "Main toxins",
        finding:
          "Crotoxin, convulxin, gyroxin and crotamine; crotamine is present or absent depending on subspecies and origin.",
        sourceId: "S2",
      },
      {
        population: "Crotoxin",
        finding:
          "A neurotoxic PLA2 making up 70-90% of the venom proteome.",
        sourceId: "S3",
      },
      {
        population: "Geographic variation",
        finding:
          "PLA2 isoform complexity varies geographically and may explain greater neurotoxicity in some regions.",
        sourceId: "S1",
      },
      {
        population: "Roraima (C. d. ruruima)",
        finding:
          "Shows hemorrhagic Type I venom, unusual for South America.",
        sourceId: "S4",
      },
    ],
    antivenom: [
      "Butantan’s anticrotalic serum is made from C. d. terrificus and C. d. collilineatus venoms (50% each); using both crotamine-positive and -negative venoms is advised.",
      "Antivenom raised against a mixture with 20% crotamine and 57% crotoxin reacted with most venom components.",
      "Crotalus antivenom did not reduce hemorrhage caused by Type I (ruruima) venom.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Silva-Júnior LN et al. Geographic variation of individual venom profile of C. durissus. J Venom Anim Toxins 2020",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7449379",
      },
      {
        id: "S2",
        citation:
          "Crotamine in C. durissus: distribution by subspecies and origin. J Venom Anim Toxins 2020",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7187639/",
      },
      {
        id: "S3",
        citation:
          "Geographic venom variation and crotamine-dependent antivenom production in C. durissus",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5427561",
      },
      {
        id: "S4",
        citation:
          "Phenotypic dichotomy in C. d. ruruima venom. PLoS Negl Trop Dis 2025;19:e0013296",
        url: "https://doi.org/10.1371/journal.pntd.0013296",
      },
    ],
  },
  {
    id: "b_jararaca",
    name: "Bothrops jararaca",
    common: "Jararaca",
    family: "Viperidae",
    regions: ["Brazil"],
    fams: ["SVMP", "PLA2", "SVSP"],
    full: true,
    summary:
      "A major cause of the roughly 30,000 snake envenomings registered yearly in Brazil, and the reference venom for testing bothropic antivenom potency. Its venom changes sharply with age.",
    distribution:
      "Abundant with a broad geographic distribution in Brazil.",
    composition: [
      {
        population: "Newborn vs adult",
        finding:
          "Venom gland transcripts differ quantitatively; newborn glands have very high metalloproteinase content, tied to a diet shift from ectotherm to endotherm prey.",
        sourceId: "S1",
      },
      {
        population: "Activity",
        finding:
          "Adult venom is mainly proteolytic with local tissue damage; juvenile venom mainly causes coagulation disorders.",
        sourceId: "S3",
      },
    ],
    antivenom: [
      "Brazil’s commercial antibothropic antivenom, made with adult venom, is less effective at neutralizing newborn venom.",
      "B. jararaca is the reference venom for assessing bothropic antivenom potency in Brazil.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "A transcriptomic view of the proteome variability of newborn and adult B. jararaca venoms",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3302817/",
      },
      {
        id: "S2",
        citation:
          "Venomics and antivenomics of B. brazili compared with B. jararaca and Brazilian pentabothropic antivenom",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7179968",
      },
      {
        id: "S3",
        citation:
          "B. moojeni venom across life stages (summarizes B. jararaca ontogeny). PLoS ONE 2021;16:e0253050",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8191990",
      },
    ],
  },
  {
    id: "c_rhodostoma",
    name: "Calloselasma rhodostoma",
    common: "Malayan pit viper",
    family: "Viperidae",
    regions: ["Malaysia", "Thailand", "Indonesia", "Vietnam"],
    fams: ["SVMP", "SVSP", "PLA2"],
    full: true,
    summary:
      "The commonest cause of snakebite in Malaysia and Thailand. Envenoming brings hemorrhage, consumptive coagulopathy, thrombocytopenia and local necrosis; the serine protease ancrod was developed from its venom.",
    distribution:
      "Widely distributed in Southeast Asia; venoms compared from Malaysia, Indonesia, Thailand and Vietnam.",
    composition: [
      {
        population: "Malaysia",
        finding: "114 proteins from 15 toxin families identified.",
        sourceId: "S1",
      },
      {
        population: "Four regions",
        finding:
          "SDS-PAGE patterns were similar with minor variations; compositional differences partly explain differences in antivenom immunoreactivity.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "Thai C. rhodostoma monovalent antivenom was tested against venoms from the four regions.",
      "A Vietnamese bite case shows the limits of non-region-specific antivenom and of delayed administration (given 33 and 39 hours after the bite).",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Proteomic characterization of Malaysian C. rhodostoma and O. hannah venoms. Toxins 2018;10:434",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6266455/",
      },
      {
        id: "S2",
        citation:
          "Tang EL et al. Comparative proteomes and neutralization of C. rhodostoma venoms from four regions of Southeast Asia. 2019",
        url: "https://eprints.um.edu.my/23282/",
      },
      {
        id: "S3",
        citation:
          "Molecular mechanisms of antivenom efficacy variation: a C. rhodostoma bite in Vietnam",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12737782/",
      },
    ],
  },
  {
    id: "h_schistosus",
    name: "Hydrophis schistosus",
    common: "Beaked sea snake",
    family: "Elapidae",
    regions: ["Malaysia", "Southeast Asia"],
    fams: ["3FTx", "PLA2"],
    full: true,
    summary:
      "A common sea snake. Envenoming causes neuromuscular paralysis and systemic myotoxicity, sometimes with acute kidney injury; its venom is a minimalist arsenal dominated by short neurotoxins.",
    distribution:
      "Coastal waters of Southeast Asia, studied from Malaysian waters.",
    composition: [
      {
        population: "Malaysia",
        finding:
          "Short neurotoxin up to about 60%, with moderate long neurotoxin and PLA2; minor CRISP (1.3%), SVMP (0.5%) and LAAO (0.2%).",
        sourceId: "S1",
      },
      {
        population: "Toxin comparison",
        finding:
          "Venom is predominated by short neurotoxin, unlike Thai Naja kaouthia, which is richer in long neurotoxin.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "Australian CSL Sea Snake Antivenom is the definitive treatment, produced from H. schistosus venom from Penang.",
      "Cobra and neuro-polyvalent antivenoms neutralized long neurotoxin and basic PLA2 moderately but short neurotoxin weakly.",
      "Thai neuro polyvalent antivenom gave the strongest paraspecific protection against sea snake venom among three antivenoms tested.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Venomics of the beaked sea snake and its cross-neutralization by heterologous antivenoms. J Proteomics 2015 (PMID 26047715)",
        url: "https://pubmed.ncbi.nlm.nih.gov/26047715/",
      },
      {
        id: "S2",
        citation:
          "Neutralization of principal toxins of Thai N. kaouthia and Malaysian H. schistosus. Toxins 2016;8:86",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4848613",
      },
      {
        id: "S3",
        citation:
          "Antivenom cross-neutralization of H. schistosus and H. curtus venoms. Toxins 2015;7:572",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4344642/",
      },
    ],
  },
  {
    id: "e_ocellatus",
    name: "Echis ocellatus",
    common: "West African carpet viper",
    family: "Viperidae",
    regions: ["Nigeria", "West Africa"],
    fams: ["SVMP", "PLA2", "SVSP", "CTL"],
    full: true,
    summary:
      "The single most medically important snake species in West Africa. Metalloproteinase-rich venom is consistent with the hemorrhagic pathology of envenoming.",
    distribution: "West Africa; venom studied from Nigeria (Kaltungo).",
    composition: [
      {
        population: "Proteome",
        finding:
          "SVMPs are 66.5% of venom proteins; 58% of these are PIII class and 32% are a PIV-SVMP with two C-type lectin-like domains.",
        sourceId: "S1",
      },
      {
        population: "Nigeria (second study)",
        finding:
          "Metalloproteinases 34.84%, PLA2 21.19% and serine proteases 15.50%.",
        sourceId: "S2",
      },
    ],
    antivenom: [
      "EchiTAb-Plus-ICP shows extensive cross-reactivity against all Echis and Bitis venoms studied, completely immunodepleting most components.",
      "An SVMP-epitope DNA-immunization antiserum neutralized hemorrhage from E. ocellatus and Cerastes cerastes venoms.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Combined snake venomics and venom gland transcriptomics of Echis ocellatus. J Proteomics 71:609-623",
        url: "https://archive.lstmed.ac.uk/402",
      },
      {
        id: "S2",
        citation:
          "Dingwoke EJ et al. Venom proteomics of Nigerian Echis ocellatus and Bitis arietans. Biochem Biophys Rep 2021;28:101164",
        url: "https://doi.org/10.1016/j.bbrep.2021.101164",
      },
      {
        id: "S3",
        citation:
          "Antivenomic assessment of EchiTAb-Plus-ICP. Am J Trop Med Hyg 2010;82:1194-1201",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2877433",
      },
      {
        id: "S4",
        citation:
          "Bioinformatics and multiepitope DNA immunization to design rational antivenom. PLoS Med 2006",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1472699/",
      },
    ],
  },
  {
    id: "h_hypnale",
    name: "Hypnale hypnale",
    common: "Hump-nosed pit viper",
    family: "Viperidae",
    regions: ["India", "Sri Lanka"],
    fams: ["PLA2", "SVMP", "SVSP"],
    full: true,
    summary:
      "Endemic to Sri Lanka and the Western Ghats. Once thought to cause mainly local effects, its bite is now known to cause serious systemic toxicity, and it is the commonest cause of snakebite in Sri Lanka. No effective antivenom exists.",
    distribution:
      "Lowlands of Sri Lanka and the Western Ghats of South India (called churrutta in Kerala).",
    composition: [
      {
        population: "Western Ghats (one snake)",
        finding:
          "37 proteins from nine snake venom families, 7 found only by de novo sequencing.",
        sourceId: "S3",
      },
      {
        population: "Western Ghats pit vipers",
        finding:
          "Marked venom variation between H. hypnale, C. malabaricus and C. gramineus; enzymatic components are a major share.",
        sourceId: "S1",
      },
    ],
    clinical:
      "Local envenoming, coagulopathy, thrombotic microangiopathy and acute kidney injury are reported.",
    antivenom: [
      "Indian and Sri Lankan polyvalent antivenoms were inadequate against the local and systemic toxicity of Western Ghats pit viper venoms.",
      "Hypnale venom is not part of the Indian immunizing mixture, so systemic envenoming is treated symptomatically; Sri Lanka is working to add H. hypnale venom to antivenom production.",
    ],
    papers: [
      {
        id: "S1",
        citation:
          "Fangs in the Ghats: pit vipers of the Western Ghats. Int J Mol Sci 2023;24:9516",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10253985",
      },
      {
        id: "S2",
        citation:
          "H. hypnale venom compared with Indian E. carinatus and D. russelii. PLoS Negl Trop Dis 2022",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9037957",
      },
      {
        id: "S3",
        citation:
          "Mass spectrometry-assisted venom profiling of H. hypnale from the Western Ghats",
        url: "https://katalog.lib.cas.cz/KNAV/EdsRecord/cmedm,29990557",
      },
      {
        id: "S4",
        citation:
          "Systematic review of hump-nosed viper envenoming and the need for antivenom",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4062887",
      },
    ],
  },
];

export function getSpeciesById(id: string): SpeciesRecord | undefined {
  return SPECIES_DB.find((s) => s.id === id);
}

export function getAllRegions(): string[] {
  const set = new Set<string>();
  for (const s of SPECIES_DB) {
    for (const r of s.regions) {
      set.add(r);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}
