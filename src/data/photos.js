const image = (id) => `https://images.unsplash.com/${id}?q=80&w=800&auto=format&fit=crop`;

// Historical dates and attributions are intentionally qualified where the evidence is uncertain.
export const photos = [
  {
    id: 1, lat: 27.7104, lng: 85.3486, name: 'Pashupatinath Temple', province: 'Bagmati', district: 'Kathmandu', category: 'Hindu Temple', established: 'Medieval; present structure rebuilt over time', builtBy: 'Multiple patrons; exact early patronage uncertain', deity: 'Lord Shiva', image: image('photo-1605649487212-47bdab064df7'),
    history: 'Pashupatinath developed over centuries as a major Shaiva pilgrimage center on the Bagmati River. The earliest foundation date and patron are not securely established, and the present pagoda reflects later rebuilding. The complex serves worship of Shiva and associated rites along the sacred river. It forms part of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 2, lat: 27.7167, lng: 85.4279, name: 'Changu Narayan Temple', province: 'Bagmati', district: 'Bhaktapur', category: 'Hindu Temple', established: 'At least 464 CE inscription; building phases vary', builtBy: 'Licchavi-era royal patronage; individual attribution uncertain', deity: 'Lord Vishnu', image: image('photo-1600091496856-8b21eb66db15'),
    history: 'Changu Narayan is a Vishnu temple complex on a ridge east of the Kathmandu Valley. A pillar inscription dated 464 CE and associated with King Manadeva is an important early historical record from the site. The inscription documents royal devotion and political history, not a definitive construction date for every surviving structure. The temple is part of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 3, lat: 27.7215, lng: 85.362, name: 'Boudhanath Stupa', province: 'Bagmati', district: 'Kathmandu', category: 'Buddhist Stupa', established: 'Early medieval; exact foundation date uncertain', builtBy: 'Unknown; foundation traditions differ', deity: 'Buddha', image: image('photo-1588665285958-7b8e45e0316b'),
    history: 'Boudhanath is a monumental stupa and an important center of Tibetan Buddhist practice in Nepal. Accounts of its origins vary, so a precise founding date or builder cannot be stated with confidence. Its design provides a focus for circumambulation, offerings, and community ritual. The stupa is part of the Kathmandu Valley UNESCO World Heritage property.',
  },
  {
    id: 4, lat: 27.671, lng: 85.429, name: 'Nyatapola Temple', province: 'Bagmati', district: 'Bhaktapur', category: 'Hindu Temple', established: '1702 CE', builtBy: 'King Bhupatindra Malla', deity: 'Siddhi Lakshmi', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Nyatapola is a five-tiered pagoda temple commissioned during the reign of King Bhupatindra Malla and completed in 1702. It is dedicated to Siddhi Lakshmi, whose image is not ordinarily open to public viewing. The monumental stairway is guarded by paired figures that increase in strength toward the sanctuary. The temple is a landmark of Bhaktapur’s historic urban and religious life.',
  },
  {
    id: 5, lat: 27.899, lng: 84.583, name: 'Manakamana Temple', province: 'Gandaki', district: 'Gorkha', category: 'Hindu Temple', established: 'Historic shrine; precise foundation date uncertain', builtBy: 'Specific original patron uncertain', deity: 'Goddess Bhagwati', image: image('photo-1544735716-392fe2489ffa'),
    history: 'Manakamana is a hilltop shrine dedicated to Bhagwati and an important pilgrimage destination in Gorkha. Devotees visit to make offerings and seek blessings, a role reflected in the site’s living traditions. Stories about its origins and royal connections should be distinguished from securely dated building evidence. The shrine continues to serve worshippers and visitors from across Nepal.',
  },
  {
    id: 6, lat: 28.8167, lng: 83.8667, name: 'Muktinath Temple', province: 'Gandaki', district: 'Mustang', category: 'Hindu & Buddhist Pilgrimage Site', established: 'Ancient pilgrimage landscape; present shrine date uncertain', builtBy: 'Present-structure attribution uncertain', deity: 'Vishnu / Chumig Gyatsa traditions', image: image('photo-1605649487212-47bdab064df7'),
    history: 'Muktinath is a high-altitude sacred landscape revered in Hindu and Buddhist traditions. Pilgrims visit the shrine, water spouts, and places associated with the natural flame. The religious importance of the landscape is broader than any one building phase, and precise dates for the current structures should be treated cautiously. Its shared traditions make it a distinctive pilgrimage destination in Mustang.',
  },
  {
    id: 7, lat: 27.425, lng: 87.768, name: 'Pathibhara Devi Temple', province: 'Koshi', district: 'Taplejung', category: 'Hindu Temple', established: 'Traditional pilgrimage site; date uncertain', builtBy: 'Unknown; local communities sustain the shrine', deity: 'Goddess Pathibhara', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Pathibhara is a high-altitude shrine and pilgrimage destination in Taplejung. The site’s origin stories belong to local religious traditions, while a securely documented foundation date has not been established here. Pilgrims travel to make offerings to the goddess, and the journey forms part of the devotional experience. The shrine remains an important living center of worship in eastern Nepal.',
  },
  {
    id: 8, lat: 27.836, lng: 86.764, name: 'Tengboche Monastery', province: 'Koshi', district: 'Solukhumbu', category: 'Buddhist Monastery', established: '1916 CE (commonly recorded foundation)', builtBy: 'Lama Gulu', deity: 'Buddha and Vajrayana Buddhist deities', image: image('photo-1570168007204-dfb528c6958f'),
    history: 'Tengboche Monastery was established as a Sherpa Buddhist center in the Khumbu region. It serves local communities and pilgrims, connecting religious practice with the Himalayan landscape. The monastery has experienced destruction and rebuilding, so its foundation date should not be confused with the age of the current buildings. Its Mani Rimdu celebrations are an important part of regional religious life.',
  },
  {
    id: 9, lat: 26.7275, lng: 85.925, name: 'Janaki Mandir', province: 'Madhesh', district: 'Dhanusha', category: 'Hindu Temple', established: 'Completed 1911 CE', builtBy: 'Queen Vrisha Bhanu of Tikamgarh is associated with its construction', deity: 'Goddess Sita', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Janaki Mandir is a major temple in Janakpur dedicated to Sita, also known as Janaki. The present building was completed in the early twentieth century and is associated with Queen Vrisha Bhanu of Tikamgarh. It stands within a landscape deeply connected to Ramayana traditions and local pilgrimage. Its architecture and active festivals make it one of Madhesh Province’s most recognizable religious landmarks.',
  },
  {
    id: 10, lat: 27.679, lng: 83.507, name: 'Maya Devi Temple', province: 'Lumbini', district: 'Rupandehi', category: 'Buddhist Temple', established: 'Sacred site dates to the 6th century BCE or earlier; phases vary', builtBy: 'Ashoka erected a pillar at Lumbini; earlier shrine patron unknown', deity: 'Buddha (birthplace shrine)', image: image('photo-1600091496856-8b21eb66db15'),
    history: 'Lumbini is revered as the birthplace of Siddhartha Gautama, the Buddha. Archaeology documents successive structures at the sacred site, and the Ashokan pillar records the emperor’s visit in the third century BCE. This does not mean Ashoka built every structure or establish the date of the modern protective temple. Lumbini is a UNESCO World Heritage property and a major Buddhist pilgrimage destination.',
  },
  {
    id: 11, lat: 28.6, lng: 81.6167, name: 'Kakrebihar', province: 'Karnali', district: 'Surkhet', category: 'Historic Monument', established: 'Medieval; precise date uncertain', builtBy: 'Unknown', deity: 'Hindu and Buddhist figures', image: image('photo-1588665285958-7b8e45e0316b'),
    history: 'Kakrebihar is a medieval stone monument complex in the Surkhet Valley, known for carved religious imagery. Its remains reflect artistic and religious connections across the region, including Hindu and Buddhist traditions. The patron and exact construction date have not been firmly identified, so both remain uncertain. The site is an important archaeological landmark in Karnali Province.',
  },
  {
    id: 12, lat: 29.45, lng: 81.35, name: 'Badimalika Temple', province: 'Sudurpashchim', district: 'Bajura', category: 'Hindu Temple', established: 'Traditional pilgrimage site; date uncertain', builtBy: 'Unknown; local communities sustain the pilgrimage', deity: 'Goddess Bhagwati', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Badimalika is a remote high-altitude shrine and pilgrimage destination in Bajura. Devotional traditions associate the site with Bhagwati, and an annual pilgrimage draws worshippers across difficult mountain routes. A precise construction date and individual founder are not established in this record. The surrounding landscape and continuing pilgrimage are central to the site’s cultural significance.',
  },
].map((site) => ({ ...site, title: site.name, camera: 'Heritage archive', story: site.history }));

export const provinces = ['Bagmati', 'Gandaki', 'Koshi', 'Madhesh', 'Lumbini', 'Karnali', 'Sudurpashchim'];
export const categories = [...new Set(photos.map((photo) => photo.category))];
