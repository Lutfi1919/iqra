import './App.css'
import { Button, Spinner } from 'flowbite-react';
import { PiBookOpen } from "react-icons/pi";
import { useEffect, useState } from 'react';
import SearchBarComp from './components/SearchBarComp';
import SuratList from './components/SuratList';
import FooterComp from './components/FooterComp';
import DropdownComp from './components/DropdownComp';
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  const [surat, setSurat] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  
  async function getSurat() {
    const url = "https://equran.id/api/v2/surat";
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setSurat(result.data);
      setLoading(false)
    } catch(error) {
      console.error(error.message);
    }
  }

  const processSearch = surat.filter((filteredSurat) =>
    filteredSurat.namaLatin.replace(/-/g, ' ').replace(/'/g, '').toLowerCase().includes(search.toLowerCase())
  );

  function processSort(type) {
    let sortedSurat = [...surat];
    if (type == "alfabet menurun") {
      sortedSurat.sort(function(a, b) {return a.nomor - b.nomor});
    } else if (type == "alfabet menaik") {
      sortedSurat.sort(function(a, b) {return b.nomor - a.nomor})
    } else if (type == "surat terbanyak") {
      sortedSurat.sort(function(a, b) {return b.jumlahAyat - a.jumlahAyat})
    } else if (type == "surat tersedikit") {
      sortedSurat.sort(function(a, b) {return a.jumlahAyat - b.jumlahAyat});
    }
    setSurat(sortedSurat);
  }

  useEffect(() => {
    getSurat();
    AOS.init({});
  }, []);

  return (
    <>
      <div className="md:rounded-b-[220px] relative z-10 bg-[url('./assets/bg-islam.png')] bg-blend-multiply md:shadow-2xl" style={{ backgroundColor: "#0D5466", marginTop: "-10px"}}>
        <div className="py-18 md:py-24 flex flex-col items-center">
          <h1 className="text-7xl md:text-8xl font-avenue text-white text-center md:mt-10">Iqra</h1>
          <h1 className="text-6xl md:text-6xl font-avenue text-white text-center">Al-Quran Digital</h1>
          <h1 className="text-gray-200 text-center font-philosopher text-2xl mt-10">Dekatkan diri kepada Al-Qur’an, kapan pun dan di mana pun.</h1>
          <Button size='xl' className="shadow-2xl bg-white! text-[#0D5466]! mt-12 cursor-pointer transition-all hover:bg-[#c7c7c7]! hover:-translate-y-0.5 z-1 rounded-2xl mb-10 font-philosopher" href="#surat"><PiBookOpen className='me-2 text-xl mb-0.5'/>Mulai Membaca</Button>
        </div>
      </div>
      <div id="surat"></div>
      <div className=" bg-[url('./assets/bg-3.jpg')]" style={{marginTop: "-220px"}}>
        <h1 className="pt-80 pb-7 md:pb-10 text-3xl md:text-4xl text-center font-philosopher">Temukan ketenangan dalam ayat-ayat-Nya...</h1>
        <div className="md:flex md:justify-between mx-5 md:mt-10 md:mx-16">
          <SearchBarComp processSearch={setSearch}/>
          <DropdownComp processSort={processSort} />
        </div>
        {
          loading ? (
            <div className="text-center my-50">
              <Spinner aria-label="Default status example" /> Sedang Mengambil Data.....
            </div>
          ) : (
            <SuratList data={processSearch} type={true} className=""/>
          )
        }
      </div>
      <FooterComp />
    </>
  )
}

export default App
