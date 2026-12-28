/**
 * content.js — all text and links on the site. Edit here only.
 * The page is built from this file as plain HTML (see src/page.js), so it is
 * readable by search engines and without JavaScript.
 * Sources: extended CV of 14 November 2026, the thesis synopsis, and the earlier Google Sites page.
 */
export const site = {
  title: 'Amit Singh · Greenhouse gases from eutrophic lakes',
  description: 'Amit Singh, PhD candidate at IIT Roorkee. Greenhouse gas measurement on eutrophic urban lakes, and biogas from the algae that grows in them.',
};

export const person = {
  name: 'Amit Singh',
  role: 'PhD candidate',
  department: 'Department of Hydro and Renewable Energy',
  institute: 'Indian Institute of Technology Roorkee',
  email: 'amit_s@hre.iitr.ac.in',
  links: [
    ['Google Scholar', 'https://scholar.google.com/citations?user=sW2C-aMAAAAJ'],
    ['ORCID', 'https://orcid.org/0009-0000-9419-9994'],
    ['LinkedIn', 'https://www.linkedin.com/in/amit-singh-448761b8'],
  ],
};

export const hero = {
  headline: 'Eutrophic lakes emit methane. The algae behind it is also a fuel.',
  lede: 'I measure greenhouse gases rising from urban lakes, and work out what it takes to turn the harvested algae into biogas.',
  caption: ['Fig. 1', 'Section model of a eutrophic lake: sediment, water, and a floating chamber.'],
};

// The scroll film after the opening. One entry per stop of the model (blender/plant.py), in order.
export const film = {
  title: 'From lake to fuel',
  caption: ['Fig. 2', 'Conceptual model of the assessed system. Not to scale.'],
  steps: [
    { name: 'Lake', title: 'Too many nutrients', body: 'Urban lakes receive nutrients faster than they can absorb them. Algae covers the surface, and as it decays it releases methane.' },
    { name: 'Harvest', title: 'Take the algae out', body: 'Collected before it decays, the algae stops being a source of gas. It becomes a feedstock.' },
    { name: 'Digestion', title: 'Let microbes do the work', body: 'In a sealed tank without oxygen, the algae breaks down into biogas.', result: ['194.0 mL', 'methane per gram of volatile solids, best batch yield'] },
    { name: 'Hydrogen', title: 'Add sunlight', body: 'Solar panels float on the same lake. They run an electrolyser, which splits water into hydrogen and oxygen.' },
    { name: 'Methanation', title: 'Upgrade the gas', body: 'Biogas still carries carbon dioxide. Hydrogen converts it into more methane.' },
    { name: 'Fuel', title: 'Count everything', body: 'The gas comes out carbon negative on its own solar array. It does not yet pay for itself, with a 6.6% return against a 9.6% discount rate.', result: ['−1.72 kg', 'CO₂-eq per Nm³ of biomethane'] },
  ],
};

// figure: a drawing from src/figures.js. photo: a picture. With both, they sit side by side. links: papers and abstracts on the same subject.
export const work = [
  {
    title: 'A floating chamber for lake gases',
    body: 'Greenhouse gas flux from water is usually measured with costly laboratory instruments. I designed and built an automated floating chamber for under ₹10,000. It logs methane and carbon dioxide without an operator, and was tested on three water bodies over multiple seasons.',
    result: ['R² 0.9904', 'methane calibration against a certified standard, 0 to 800 ppm'],
    meta: ['Instrument', 'Patent application filed'],
    photo: { src: '/images/chamber.webp', w: 960, h: 1280 }, figure: 'chamber', caption: 'The prototype during calibration, December 2025, and how a floating chamber works (schematic, not measured data).',
    links: [],
  },
  {
    title: 'Four water bodies, season by season',
    body: 'Urban lakes receive nutrients faster than they can absorb them. Hauz Khas Lake, fed by treated sewage, and a hypereutrophic pond in Bhagwanpur were followed from dissolved oxygen to chlorophyll-a, with Bhimtal Lake and Omkareshwar Reservoir as controls.',
    result: ['191.7 ± 10.7', 'Trophic State Index of Hauz Khas Lake, far into the hypereutrophic class'],
    meta: ['Field study', 'New Delhi, Roorkee, Nainital, Omkareshwar'],
    model: { src: '/images/lakes-model.webp', w: 1200, h: 1040, alt: 'Model of Bhimtal Lake, Hauz Khas Lake and Bhagwanpur Pond, cut to one scale', labels: [[17, 80, 'Bhimtal Lake', 'Nainital'], [74.9, 34, 'Hauz Khas Lake', 'New Delhi'], [75.6, 60, 'Bhagwanpur Pond', 'Roorkee'], [74.1, 85, '500 m', '']] },
    caption: 'Real shorelines of three sites, cut to one scale, north up. Depths are not modelled. Omkareshwar Reservoir is too large to fit.', credit: ['Shorelines © OpenStreetMap contributors', 'https://www.openstreetmap.org/copyright'],
    links: [['Paper, 2025', 'https://doi.org/10.1016/j.scowo.2025.100126'], ['EGU abstract, 2024', 'https://doi.org/10.5194/egusphere-egu24-14427']],
  },
  {
    title: 'Waste algae to biogas',
    body: 'Algae left in a lake decays and releases methane. Harvested, the same biomass can be digested for energy. In batch tests the best yield came at 5 g of volatile solids per litre, about 65% of the theoretical limit.',
    result: ['194.0 mL', 'methane per gram of volatile solids, in biogas of 67.1% methane'],
    meta: ['Laboratory', 'Anaerobic digestion'],
    photo: { src: '/images/lab-incubator.webp', w: 1600, h: 1200 }, caption: 'Digestion bottles in the incubator, January 2025.',
    links: [['Review, 2023', 'https://doi.org/10.1016/j.scitotenv.2022.160722'], ['Paper, 2023', 'https://doi.org/10.3311/PPch.22005'], ['EGU abstract, 2026', 'https://doi.org/10.5194/egusphere-egu26-16190']],
  },
  {
    title: 'What the whole system costs',
    body: 'Algae harvesting, digestion and power-to-methane were assessed as one plant. Its internal rate of return is 6.6% against a 9.6% discount rate, so it does not pay on its own. Over 5,000 Monte Carlo runs, the credit for exported solar power came out to be the dominant economic driver.',
    result: ['−1.72 kg', 'CO₂-eq per Nm³ of biomethane on its own floating solar array, against +2.53 kg on the present Indian grid'],
    meta: ['Techno-economics', 'With the University of Debrecen'],
    figure: 'plant', caption: 'From lake algae to methane.',
    links: [['Related paper, 2023', 'https://doi.org/10.3390/en16248009']],
  },
];

export const about = {
  photo: { src: '/images/portrait.webp', w: 656, h: 820, alt: 'Portrait of Amit Singh' },
  paragraphs: [
    'Urban lakes are treated as scenery, yet a nutrient-loaded lake works as a source of methane and carbon dioxide. My doctoral research measures these emissions in the field and assesses one way of reducing them: removing the algae and recovering its energy.',
    'The thesis is supervised by Prof. Sanjeev Kumar Prajapati at IIT Roorkee and Prof. Attila Bai at the University of Debrecen, Hungary. The synopsis is complete and the defence is scheduled for January 2027.',
  ],
  facts: [
    ['Thesis', 'Techno-Environ-Economic Assessment of Waste Algae to Biogas for GHG Mitigation from Eutrophic Lakes'],
    ['Fellowship', 'Prime Minister’s Research Fellow, 2023–2026. GATE qualified in 2018, 2019 and 2020'],
    ['Education', 'M.Tech. Environmental Engineering, NIT Kurukshetra, 2021. B.Tech. Civil Engineering, AKTU Lucknow, 2015'],
    ['Methods', 'Gas chromatography, UV-Vis spectrometry, methane potential assays, water quality probes. R, Arduino, AutoCAD, Fusion, Origin'],
    ['Member', 'European Geosciences Union, Society for Freshwater Science'],
    ['Citations', '84 citations, h-index 4 (Google Scholar, December 2026)'],
  ],
};

export const publications = [
  { year: 2026, title: 'Microwave-assisted pyrolysis of biomass for bioenergy production', authors: 'Bisht, Mishra, Anand, Singh, Tiwari, Shobana, Kumar, Kumar, Pant, Prajapati', venue: 'Renewable and Sustainable Energy Reviews, 226', doi: '10.1016/j.rser.2025.116344' },
  { year: 2025, title: 'Exploring spatiotemporal water quality change of eutrophicated urban lake', authors: 'Singh, Anand, Prajapati, Bai', venue: 'Sustainable Chemistry One World, 8', doi: '10.1016/j.scowo.2025.100126' },
  { year: 2023, title: 'Anaerobic digestion as a tool to manage eutrophication and associated greenhouse gas emission', authors: 'Singh, Rana, Tiwari, Kumar, Saxena, Anand, Prajapati', venue: 'Science of The Total Environment, 861', doi: '10.1016/j.scitotenv.2022.160722' },
  { year: 2023, title: 'Economic Evaluation of a 1 MWel Capacity Power-to-Biomethane System', authors: 'Bai, Balogh, Nagy, Csedő, Sinóros-Szabó, Pintér, Prajapati, Singh, Gabnai', venue: 'Energies, 16', doi: '10.3390/en16248009' },
  { year: 2023, title: 'Waste Algae for Bioenergy Generation to Mitigate Eutrophication and Greenhouse Emissions in Water Bodies', authors: 'Singh, Anand, Bai, Gabnai, Prajapati', venue: 'Periodica Polytechnica Chemical Engineering, 67', doi: '10.3311/PPch.22005' },
];

// No journal names until a decision is made.
export const submitted = [
  { title: 'Self-generated power removes capacity utilisation from eutrophic-lake biomethane economics', authors: 'Singh, Prajapati, Bai' },
  { title: 'Public awareness and attitudes in algae-biogas-energy storage systems: A Hungarian-Indian comparative study', authors: 'Gabnai, Bai, Singh, Prajapati, Nagy, Balogh' },
];

// Filed. Add the application number here when wanted.
export const patent = {
  title: 'An autonomous floating static chamber with real-time monitoring for in situ greenhouse gas flux measurement',
  authors: 'Singh, Prajapati',
  status: 'Indian patent application filed, IIT Roorkee',
};

export const talks = [
  { where: 'EGU General Assembly 2026, Vienna', kind: 'Poster', title: 'Blue–Green Infrastructure of Urban Ponds: Nature-Based Algal Harvesting for Greenhouse Gas Mitigation and Bioenergy Recovery', doi: '10.5194/egusphere-egu26-16190' },
  { where: 'AAR 2025, Kochi', kind: 'Poster', title: 'Energy Generation Potential of Algal Biomass from Eutrophic Urban Waterbodies: Case Study of Hauz Khas Lake' },
  { where: 'EGU General Assembly 2024, Vienna', kind: 'Oral', title: 'Potential of greenhouse gas emissions from urban lakes recharged with STP effluent', doi: '10.5194/egusphere-egu24-14427', link: ['Slides', 'https://drive.google.com/file/d/1hzNZq-JkjYEE0BUIYa9NFVDDRhufshkC/view'] },
  { where: 'Central European Power-to-Gas Conference, Budapest', kind: 'Oral', title: 'Role of Algal Bio-methanation in GHG Mitigation from Waterbodies (Lakes)', link: ['Slides (PDF)', 'https://public.ek-cer.hu/~pressure/2022p2g/presentations/Amit%20Singh%20Presentation_P2G.pdf'] },
  { where: 'International Symposium on Algal Research, IIT Guwahati', kind: 'Oral', title: 'Waste algae to biomethane for reducing greenhouse emissions from eutrophic lake', link: ['Slides', 'https://drive.google.com/file/d/1g5jH5LXtRGI_KjQYU-t6JFx52tFCJw09/view'] },
  { where: 'Pollution Prevention and Clean Technology, Czech Republic (online)', kind: 'Poster', title: 'Quantifying the invisible threat: carbon emission from India’s eutrophic lakes', link: ['Poster (PDF)', 'https://drive.google.com/file/d/1b3hrrkbBS-014_2xBesv0JgKbF7Ct_wd/view'] },
  { where: '8th International R&D Conference, IIT Roorkee', kind: 'Oral', title: 'Water quality assessment and management of urban lakes', link: ['Slides', 'https://drive.google.com/file/d/1AhtvNfNLlJ4S6sIrqI1ctQchKh9Hvo4I/view'] },
];

export const service = [
  { kind: 'Research', title: 'Waste Algae to Biogas for Clean Energy and Environment', note: 'Junior Research Fellow, about 1.5 years', where: 'Indo-Hungarian project, Department of Science and Technology, Government of India' },
  { kind: 'Mentoring', title: 'Anaerobic Co-Digestion of Food Waste and Duckweed for Sustainable Biogas Production', note: 'Research mentor for a master’s dissertation, completed May 2026', where: 'Central University of Tamil Nadu' },
  { kind: 'Teaching', title: 'Environmental Engineering II', note: '50 contact hours, August to November 2024', where: 'College of Engineering Roorkee' },
  { kind: 'Teaching', title: 'Environmental Engineering, Soil Mechanics, Environmental Planning', note: 'Assistant Professor on contract, 6 months', where: 'Aryavart Institute of Technology and Management' },
  { kind: 'Teaching', title: 'Physics and Mathematics', note: 'Teaching assistant', where: 'Priyadarshini Public College' },
  { kind: 'Teaching', title: 'Undergraduate and laboratory teaching', note: 'Teaching assistant', where: 'Government Degree College, Mangalore, Haridwar, and IIT Roorkee' },
  { kind: 'Organising', title: 'Carbon Footprints and GHG Emissions from Surface Water', note: 'Student coordinator of the departmental workshop, April 2024', where: 'IIT Roorkee' },
  { kind: 'Review', title: 'Journal of Environmental Chemical Engineering', note: 'Peer reviewer', where: 'Elsevier' },
];

// One array per row of the gallery. Photos in a row share a height and are never cropped.
export const fieldwork = [
  [
    { src: '/images/field-omkareshwar.webp', w: 1600, h: 900, place: 'Omkareshwar, Madhya Pradesh', date: 'April 2026', text: 'On the reservoir by boat, during a research visit.' },
    { src: '/images/conf-p2g-budapest.webp', w: 975, h: 1300, place: 'Budapest', date: 'December 2022', text: 'Speaking at the Power-to-Gas conference.' },
  ],
  [
    { src: '/images/conf-algae.webp', w: 975, h: 1300, place: 'IIT Guwahati', date: 'June 2023', text: 'At the International Symposium on Algal Research, with the laboratory’s poster.' },
    { src: '/images/lab-bench.webp', w: 1600, h: 1200, place: 'Laboratory', date: 'January 2025', text: 'Digestion bottles on the bench.' },
    { src: '/images/conf-poster.webp', w: 1600, h: 1067, place: 'Budapest', date: 'December 2022', text: 'A visitor reading our poster on greenhouse gases from water bodies.' },
  ],
  [
    { src: '/images/field-haridwar.webp', w: 1600, h: 1200, place: 'Haridwar', date: '', text: 'Visit to a sewage treatment plant under the Namami Gange programme.' },
    { src: '/images/team.webp', w: 1600, h: 1200, place: 'Budapest', date: 'December 2022', text: 'With the Indo-Hungarian project team.' },
  ],
  [
    { src: '/images/supervisor.webp', w: 1400, h: 1050, place: 'Budapest', date: 'December 2022', text: 'By the Danube, with Prof. Prajapati.' },
    { src: '/images/field-awwa.webp', w: 1600, h: 729, place: 'Field visit', date: 'March 2023', text: 'With the American Water Works Association student chapter.' },
  ],
];
