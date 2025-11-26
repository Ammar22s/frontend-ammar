import React from 'react';

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-red-600 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="text-white text-3xl font-bold font-['Poppins']">
              GACOAN
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-lg font-medium">
            <a href="#home" className="text-white hover:text-red-200 transition-colors duration-200">Home</a>
            <a href="#menu" className="text-white hover:text-red-200 transition-colors duration-200">Menu</a>
            <a href="#about" className="text-white hover:text-red-200 transition-colors duration-200">Tentang Kami</a>
            <a href="#contact" className="text-white hover:text-red-200 transition-colors duration-200">Kontak</a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-red-200 focus:outline-none focus:text-red-200"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={!isOpen ? "M4 6h16M4 12h16m-4 6h4" : "M6 18L18 6M6 6l12 12"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-red-700">Home</a>
          <a href="#menu" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-red-700">Menu</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-red-700">Tentang Kami</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-red-700">Kontak</a>
        </div>
      </div>
    </nav>
  );
};

// Home Component
const Home = () => {
  return (
    <section id="home" className="bg-gray-100 flex items-center justify-center min-h-screen py-20 px-4">
      <div className="text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-red-700 tracking-wide mb-4">
          <span className="bg-yellow-300 px-4 py-2 rounded-full shadow-lg inline-block transform -rotate-2">
            Nikmati
          </span>
          <br />
          Sensasi Pedas Gacoan!
        </h1>
        <p className="text-xl md:text-2xl text-gray-800 mb-8 max-w-2xl mx-auto">
          Mie pedas legendaris, dimsum lezat, dan minuman segar yang siap bikin ketagihan.
        </p>
        <a href="#menu" className="bg-red-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:bg-red-700 transition duration-300 transform hover:scale-105">
          Lihat Menu
        </a>
      </div>
    </section>
  );
};

// Menu Component
const Menu = () => {
  const menuItems = [
    {
      name: "Mie Gacoan",
      description: "Mie pedas dengan bumbu spesial dan topping ayam cincang.",
      image: "https://placehold.co/400x300/ff7e5f/000000?text=Mie+Gacoan",
      price: "Rp 12.000"
    },
    {
      name: "Mie Hompimpa",
      description: "Mie asin gurih tanpa rasa pedas, cocok untuk yang tidak suka pedas.",
      image: "https://placehold.co/400x300/ffaf69/000000?text=Mie+Hompimpa",
      price: "Rp 10.000"
    },
    {
      name: "Mie Suit",
      description: "Mie pedas manis dengan perpaduan saus istimewa.",
      image: "https://placehold.co/400x300/fec85a/000000?text=Mie+Suit",
      price: "Rp 12.000"
    },
    {
      name: "Dimsum Udang Keju",
      description: "Dimsum berisi udang dan keju yang lumer di mulut.",
      image: "https://placehold.co/400x300/fe9e72/000000?text=Dimsum",
      price: "Rp 8.000"
    },
    {
      name: "Es Gobak Sodor",
      description: "Minuman segar dengan campuran buah-buahan dan jelly.",
      image: "https://placehold.co/400x300/9eebcf/000000?text=Es+Gobak+Sodor",
      price: "Rp 10.000"
    },
    {
      name: "Es Sluku Bathok",
      description: "Es alpukat khas Gacoan dengan taburan cokelat.",
      image: "https://placehold.co/400x300/87d3e0/000000?text=Es+Sluku+Bathok",
      price: "Rp 12.000"
    }
  ];

  return (
    <section id="menu" className="bg-white py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          Menu Kami
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <span className="text-xl font-semibold text-red-600">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// About Component
const About = () => {
  return (
    <section id="about" className="bg-gray-100 py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          Tentang Kami
        </h2>
        <div className="max-w-3xl mx-auto text-lg text-gray-700 space-y-6 text-center">
          <p>
            Mie Gacoan adalah restoran mie pedas No. 1 di Indonesia yang menjadi
            bagian dari PT Pesta Pora Abadi. Berdiri sejak tahun 2016, "Mie Gacoan"
            kini telah tumbuh menjadi merek F&B paling terkemuka di Indonesia.
          </p>
          <p>
            Nama "Gacoan" sendiri diambil dari kata "Gaco" yang artinya jagoan,
            atau andalan. Kami bertekad untuk menyajikan pengalaman kuliner
            yang tak terlupakan bagi para pelanggan kami.
          </p>
          <p>
            Dengan puluhan cabang di seluruh Indonesia, kami terus berupaya
            menghadirkan cita rasa yang konsisten dan pelayanan terbaik untuk
            menjadi andalan Anda dalam menikmati mie pedas.
          </p>
        </div>
      </div>
    </section>
  );
};

// Contact Component
const Contact = () => {
  return (
    <section id="contact" className="bg-white py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          Hubungi Kami
        </h2>
        <div className="max-w-xl mx-auto">
          <form className="bg-gray-50 p-8 rounded-lg shadow-lg space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Nama Lengkap</label>
              <input type="text" id="name" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
              <input type="email" id="email" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500" />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Pesan</label>
              <textarea id="message" rows="4" className="w-full p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded-md shadow-lg hover:bg-red-700 transition duration-300">
              Kirim Pesan
            </button>
          </form>
          <div className="text-center mt-12 text-gray-600">
            <p className="text-lg font-semibold">Alamat Kantor Pusat</p>
            <p>Jl. Raya Bintaro No. 101, Jakarta Selatan</p>
            <p className="mt-4 text-lg font-semibold">Telepon</p>
            <p>+62 21 1234 5678</p>
            <p className="mt-4 text-lg font-semibold">Email</p>
            <p>info@gacoan.co.id</p>
          </div>
        </div>
      </div>
    </section>
  );
};


// Main App Component
const App = () => {
  const [activeSection, setActiveSection] = React.useState('home');

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'menu', 'about', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;700;800&display=swap');
        body {
          font-family: 'Poppins', sans-serif;
          scroll-behavior: smooth;
        }
        html {
          scroll-behavior: smooth;
        }
        section {
          min-height: 100vh;
        }
      `}</style>
      <script src="https://cdn.tailwindcss.com"></script>
      <div className="font-['Poppins']">
        <Navbar />
        <Home />
        <Menu />
        <About />
        <Contact />
      </div>
    </>
  );
};

export default App;
