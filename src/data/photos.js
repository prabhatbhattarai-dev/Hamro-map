const image = (id) => `https://images.unsplash.com/${id}?q=80&w=1000&auto=format&fit=crop`;

export const photos = [
  {
    id: 1, lat: 27.7104, lng: 85.3486, name: 'Pashupatinath Temple', province: 'Bagmati', district: 'Kathmandu', category: 'Hindu Temple', established: 'Medieval; present structure later rebuilt', builtBy: 'Multiple patrons; exact early patronage uncertain', deity: 'Lord Shiva', image: image('photo-1605649487212-47bdab064df7'),
    history: 'Pashupatinath developed over centuries as a major Shaiva pilgrimage center on the Bagmati River. The earliest foundation date and patron are not securely established, and the present pagoda reflects later rebuilding. Its religious role is tied to worship of Shiva and the river’s sacred landscape. The temple complex forms part of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 2, lat: 27.7148, lng: 85.2905, name: 'Swayambhunath Stupa', province: 'Bagmati', district: 'Kathmandu', category: 'Buddhist Stupa', established: 'Early medieval; exact foundation uncertain', builtBy: 'Unknown; traditional accounts vary', deity: 'Buddha', image: image('photo-1544735716-392fe2489ffa'),
    history: 'Swayambhunath is a Buddhist stupa and pilgrimage complex on a hill above the Kathmandu Valley. Its origins are described through both historical records and religious traditions, so a single founding date or builder cannot be stated with confidence. The stupa and surrounding shrines have served generations of Buddhist worshippers. It is one of the monument zones within the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 3, lat: 27.7215, lng: 85.362, name: 'Boudhanath Stupa', province: 'Bagmati', district: 'Kathmandu', category: 'Buddhist Stupa', established: 'Early medieval; exact date uncertain', builtBy: 'Unknown; foundation traditions differ', deity: 'Buddha', image: image('photo-1588665285958-7b8e45e0316b'),
    history: 'Boudhanath is a monumental stupa and an important center of Tibetan Buddhist practice in Nepal. Accounts of its origins vary, and the date of the earliest construction is uncertain. Its design provides a focus for circumambulation, offerings, and community ritual. The stupa is part of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 4, lat: 27.7167, lng: 85.4279, name: 'Changu Narayan Temple', province: 'Bagmati', district: 'Bhaktapur', category: 'Hindu Temple', established: 'At least 464 CE inscription; temple phases vary', builtBy: 'Licchavi-era royal patronage; individual attribution uncertain', deity: 'Lord Vishnu', image: image('photo-1600091496856-8b21eb66db15'),
    history: 'Changu Narayan is a Vishnu temple complex on a ridge east of the Kathmandu Valley. A pillar inscription dated 464 CE, associated with King Manadeva, is a key early historical record from the site. The inscription provides evidence of royal devotion and the period’s political history, rather than a definitive construction date for every surviving structure. The temple is part of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 5, lat: 27.6722, lng: 85.4298, name: 'Bhaktapur Durbar Square', province: 'Bagmati', district: 'Bhaktapur', category: 'Historic Monument', established: 'Medieval; developed over several centuries', builtBy: 'Malla rulers; patronage varies by monument', deity: 'Multiple Hindu and Buddhist traditions', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Bhaktapur Durbar Square grew as a royal, civic, and religious center of the historic city. Successive Malla rulers commissioned palaces, temples, and public spaces, each with its own building history. The square’s monuments reflect Newar craftsmanship and continuing community life. It is one of the seven monument zones of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 6, lat: 27.899, lng: 84.583, name: 'Manakamana Temple', province: 'Gandaki', district: 'Gorkha', category: 'Hindu Temple', established: 'Medieval origins; present structures have later phases', builtBy: 'Historical patronage uncertain', deity: 'Goddess Bhagwati', image: image('photo-1544735716-392fe2489ffa'),
    history: 'Manakamana is a hilltop shrine dedicated to Bhagwati and is an important pilgrimage destination in Gorkha. Devotees visit to make offerings and seek blessings, a role reflected in the temple’s name and living traditions. Accounts of the temple’s origins include local histories that require careful distinction from dated documentary evidence. The shrine remains an active religious and cultural center.',
  },
  {
    id: 7, lat: 28.8167, lng: 83.8667, name: 'Muktinath Temple', province: 'Gandaki', district: 'Mustang', category: 'Hindu & Buddhist Pilgrimage Site', established: 'Ancient pilgrimage landscape; present shrine date uncertain', builtBy: 'Present-structure attribution uncertain', deity: 'Vishnu / Chumig Gyatsa traditions', image: image('photo-1605649487212-47bdab064df7'),
    history: 'Muktinath is a high-altitude sacred landscape revered in Hindu and Buddhist traditions. Pilgrims visit the shrine, water spouts, and sites associated with the natural flame. The religious importance of the place is older and broader than any single building phase, and precise dates for the current structures should be treated cautiously. Its shared traditions make it a distinctive pilgrimage destination in Mustang.',
  },
  {
    id: 8, lat: 27.425, lng: 87.768, name: 'Pathibhara Devi Temple', province: 'Koshi', district: 'Taplejung', category: 'Hindu Temple', established: 'Traditional pilgrimage site; date uncertain', builtBy: 'Local communities; specific patron unknown', deity: 'Goddess Pathibhara', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Pathibhara is a high-altitude shrine and pilgrimage destination in Taplejung. The site’s origin stories are preserved in local religious traditions, while a securely documented foundation date has not been established here. Pilgrims travel to make offerings to the goddess, and the journey itself is part of the devotional experience. The shrine remains an important living center of worship in eastern Nepal.',
  },
  {
    id: 9, lat: 27.836, lng: 86.764, name: 'Tengboche Monastery', province: 'Koshi', district: 'Solukhumbu', category: 'Buddhist Monastery', established: '1916 CE (commonly recorded foundation)', builtBy: 'Lama Gulu', deity: 'Buddha and Vajrayana Buddhist deities', image: image('photo-1570168007204-dfb528c6958f'),
    history: 'Tengboche Monastery was established as a Sherpa Buddhist center in the Khumbu region. It serves local communities and pilgrims, and its location connects religious practice with the Himalayan landscape. The monastery has experienced destruction and rebuilding, so the founding date should not be confused with the age of the current buildings. Its Mani Rimdu celebrations are an important part of regional religious life.',
  },
  {
    id: 10, lat: 26.7275, lng: 85.925, name: 'Janaki Mandir', province: 'Madhesh', district: 'Dhanusha', category: 'Hindu Temple', established: 'Completed 1911 CE', builtBy: 'Queen Vrisha Bhanu of Tikamgarh is associated with its construction', deity: 'Goddess Sita', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Janaki Mandir is a major temple in Janakpur dedicated to Sita, also known as Janaki. The present building was completed in the early twentieth century and is associated with Queen Vrisha Bhanu of Tikamgarh. It stands within a landscape deeply connected to Ramayana traditions and local pilgrimage. Its architecture and active festivals make it one of Madhesh Province’s most recognizable religious landmarks.',
  },
  {
    id: 11, lat: 27.679, lng: 83.507, name: 'Maya Devi Temple, Lumbini', province: 'Lumbini', district: 'Rupandehi', category: 'Buddhist Temple', established: 'Sacred site dates to the 6th century BCE or earlier; phases vary', builtBy: 'Ashoka erected a pillar at Lumbini; earlier shrine patron unknown', deity: 'Buddha (birthplace shrine)', image: image('photo-1600091496856-8b21eb66db15'),
    history: 'Lumbini is revered as the birthplace of Siddhartha Gautama, the Buddha. Archaeology documents successive structures at the sacred site, and the Ashokan pillar records the emperor’s visit in the third century BCE. These records do not mean Ashoka built every structure or establish the date of the modern protective temple. The site is a UNESCO World Heritage property and remains a major Buddhist pilgrimage destination.',
  },
  {
    id: 12, lat: 27.53, lng: 83.66, name: 'Ramgram Stupa', province: 'Lumbini', district: 'Nawalparasi West', category: 'Buddhist Stupa', established: 'Ancient; exact construction date uncertain', builtBy: 'Unknown', deity: 'Buddha (relic tradition)', image: image('photo-1588665285958-7b8e45e0316b'),
    history: 'Ramgram is an ancient stupa site traditionally associated with a portion of the Buddha’s relics. The site is important to Buddhist pilgrimage and archaeological study in the western Terai. Its traditional account should be distinguished from details that can be established through excavation and written records. The stupa landscape is preserved as a significant part of Nepal’s Buddhist heritage.',
  },
  {
    id: 13, lat: 28.6, lng: 81.6167, name: 'Kakrebihar', province: 'Karnali', district: 'Surkhet', category: 'Historic Monument', established: 'Medieval; precise date uncertain', builtBy: 'Unknown', deity: 'Hindu and Buddhist figures', image: image('photo-1588665285958-7b8e45e0316b'),
    history: 'Kakrebihar is a medieval stone monument complex in the Surkhet Valley, known for carved religious imagery. Its remains reflect artistic and religious connections across the region, including Hindu and Buddhist traditions. The patron and exact construction date have not been firmly identified, so both are recorded as uncertain. The site is an important archaeological landmark in Karnali Province.',
  },
  {
    id: 14, lat: 29.45, lng: 81.35, name: 'Badimalika Temple', province: 'Sudurpashchim', district: 'Bajura', category: 'Hindu Temple', established: 'Traditional pilgrimage site; date uncertain', builtBy: 'Unknown; local communities sustain the pilgrimage', deity: 'Goddess Bhagwati', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Badimalika is a remote high-altitude shrine and pilgrimage destination in Bajura. Devotional traditions associate the site with Bhagwati, and an annual pilgrimage draws worshippers across difficult mountain routes. A precise construction date and individual founder are not established in this record. The surrounding landscape and continuing pilgrimage are central to the site’s cultural significance.',
  },
  {
    id: 15, lat: 29.26, lng: 80.98, name: 'Shaileshwari Temple', province: 'Sudurpashchim', district: 'Doti', category: 'Hindu Temple', established: 'Traditional pilgrimage site; date uncertain', builtBy: 'Unknown', deity: 'Goddess Shaileshwari', image: image('photo-1605649487212-47bdab064df7'),
    history: 'Shaileshwari Temple is a prominent shrine and pilgrimage destination in Doti. It is dedicated to the goddess Shaileshwari and serves as an active center of worship for communities in Sudurpashchim. Available summaries do not establish a reliable foundation year or a single builder, so those details remain uncertain. Its festivals and local religious traditions sustain its regional importance.',
  },
].map((site) => ({ ...site, title: site.name, camera: 'Heritage archive', story: site.history }));

export const provinces = ['Bagmati', 'Gandaki', 'Koshi', 'Madhesh', 'Lumbini', 'Karnali', 'Sudurpashchim'];
export const categories = [...new Set(photos.map((photo) => photo.category))];
