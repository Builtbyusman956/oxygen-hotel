import oxygen from "../assets/oxygen.mp4"

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src={oxygen} type="video/mp4" />
      </video>

      {/* Gradient Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"></div>

      {/* Left-aligned Hero Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-xl px-6 md:px-12">
          {/* Headline */}
          <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight">
            Experience Luxury Like Never Before
          </h1>

          {/* Subtext */}
          <p className="text-white text-sm md:text-base mt-4">
            Premium rooms, fine dining, and unforgettable moments.<br />
            Your luxury stay in the heart of Ibadan.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-wrap gap-4">
            <button className="bg-[#59000d] hover:bg-[#47000a] text-white px-6 py-3 rounded-md font-semibold transition">
              Book Now
            </button>
            <button className="bg-transparent border border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-black transition">
              View Rooms
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero