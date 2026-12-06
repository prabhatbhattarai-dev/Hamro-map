const image = (id) => `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export const photos = [
  {
    id: 'pashupatinath', lat: 27.7104, lng: 85.3486, name: 'Pashupatinath Temple', province: 'Bagmati', district: 'Kathmandu', category: 'Hindu Temple', established: '1697 CE (present main structure)', builtBy: 'King Bhupalendra Malla', deity: 'Lord Shiva', image: image('photo-1605649487212-47bdab064df7'),
    history: 'Pashupatinath developed as a major centre of Shiva worship on the banks of the sacred Bagmati River. The present main temple structure is associated with reconstruction under King Bhupalendra Malla in 1697 CE, replacing earlier structures at this ancient religious site. It was built and maintained to serve Shiva devotees, support religious ceremonies, and provide a major centre for pilgrimage and Hindu worship.'
  },
  {
    id: 'changu-narayan', lat: 27.7151, lng: 85.4278, name: 'Changu Narayan Temple', province: 'Bagmati', district: 'Bhaktapur', category: 'Hindu Temple', established: '4th Century CE (early temple tradition)', builtBy: 'Traditionally attributed to King Hari Datta Verma', deity: 'Lord Vishnu', image: image('photo-1590050752117-238cb0fb12b1'),
    history: 'Changu Narayan was established as a sacred centre for the worship of Lord Vishnu in the Kathmandu Valley. The site preserves important Licchavi-period history, including King Manadeva\'s inscription dated 464 CE, although the temple\'s earliest founding attribution is traditional. Its development served religious worship and royal patronage, while its later buildings became an outstanding example of Nepalese pagoda architecture.'
  },
  {
    id: 'boudhanath', lat: 27.7215, lng: 85.3620, name: 'Boudhanath Stupa', province: 'Bagmati', district: 'Kathmandu', category: 'Buddhist Stupa', established: 'Traditionally dated to the 5th Century CE', builtBy: 'Traditionally associated with the Licchavi period; exact patron uncertain', deity: 'Buddha', image: image('photo-1588665285958-7b8e45e0')
  }
];
