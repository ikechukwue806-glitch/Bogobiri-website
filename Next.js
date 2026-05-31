export default function BogobiriWebsiteMockup() { return ( <div className="min-h-screen bg-stone-950 text-white font-sans"> {/* Hero Section */} <section className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-center px-6" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop')", }} > <div className="bg-black/60 p-8 rounded-3xl max-w-3xl shadow-2xl"> <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-wide"> Bogobiri House </h1> <p className="text-lg md:text-2xl text-stone-200 mb-8 leading-relaxed"> A cultural sanctuary in the heart of Lagos — blending art, hospitality, music, and unforgettable experiences. </p> <div className="flex gap-4 justify-center flex-wrap"> <button className="bg-amber-500 hover:bg-amber-600 transition px-6 py-3 rounded-2xl text-lg font-semibold shadow-lg"> Book a Room </button> <button className="border border-white hover:bg-white hover:text-black transition px-6 py-3 rounded-2xl text-lg font-semibold"> Explore Events </button> </div> </div> </section>

{/* About */}
  <section className="py-20 px-6 md:px-20 grid md:grid-cols-2 gap-12 items-center">
    <div>
      <h2 className="text-4xl font-bold mb-6">About Us</h2>
      <p className="text-stone-300 leading-8 text-lg">
        Bogobiri House is more than a hotel. It’s a creative and cultural
        destination where travelers, artists, and music lovers come
        together. From live performances to stylish rooms and local cuisine,
        every moment is designed to inspire.
      </p>
    </div>

    <img
      src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
      alt="Luxury Room"
      className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
    />
  </section>

  {/* Features */}
  <section className="py-20 px-6 md:px-20 bg-stone-900">
    <h2 className="text-4xl font-bold text-center mb-14">
      What We Offer
    </h2>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          title: 'Luxury Rooms',
          text: 'Comfortable and artistic rooms crafted for relaxation and style.',
        },
        {
          title: 'Live Music & Events',
          text: 'Experience unforgettable performances and vibrant nightlife.',
        },
        {
          title: 'Restaurant & Lounge',
          text: 'Enjoy curated dishes, cocktails, and authentic Lagos vibes.',
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-stone-800 p-8 rounded-3xl shadow-xl hover:scale-105 transition"
        >
          <h3 className="text-2xl font-semibold mb-4 text-amber-400">
            {item.title}
          </h3>
          <p className="text-stone-300 leading-7">{item.text}</p>
        </div>
      ))}
    </div>
  </section>

  {/* Gallery */}
  <section className="py-20 px-6 md:px-20">
    <h2 className="text-4xl font-bold text-center mb-14">Gallery</h2>

    <div className="grid md:grid-cols-3 gap-6">
      {[
        'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
      ].map((img, i) => (
        <img
          key={i}
          src={img}
          alt="Gallery"
          className="rounded-3xl h-80 w-full object-cover shadow-xl hover:scale-105 transition"
        />
      ))}
    </div>
  </section>

  {/* Contact */}
  <section className="py-20 px-6 md:px-20 bg-stone-900 text-center">
    <h2 className="text-4xl font-bold mb-6">Let’s Create Something Better</h2>
    <p className="text-stone-300 max-w-2xl mx-auto text-lg leading-8 mb-10">
      A modern online presence can help attract more guests, increase event
      bookings, and showcase the true spirit of Bogobiri House.
    </p>

    <button className="bg-amber-500 hover:bg-amber-600 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg">
      Contact Us
    </button>
  </section>
</div>

); }
