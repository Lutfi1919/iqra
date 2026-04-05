import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import SuratList from "../components/SuratList";
import AyatList from "../components/AyatList";
import { Spinner } from "flowbite-react";
import SearchBarComp from "../components/SearchBarComp";

export default function Surat() {
    const { suratId } = useParams();
    const [surat, setSurat] = useState([]);
    const [detailSurat, setDetailSurat] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    async function getSurat() {
        const url = "https://equran.id/api/v2/surat";
        try {
            const response = await fetch(url);
            if (!response.ok) {
               throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            setSurat(result.data);
        } catch(error) {
            console.error(error.message);
        }
    }

    async function getDetailSurat() {
        const url = "https://equran.id/api/v2/surat/" + suratId;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            setDetailSurat(result.data);
            setLoading(false);
        } catch (error) {
            console.log(error.message);
        }
    }

    const processSearch = surat.filter((filteredSurat) =>
        filteredSurat.namaLatin.replace(/-/g, ' ').replace(/'/g, '').toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        getSurat();
        getDetailSurat();
    }, [suratId])

    return (
        <div className="flex h-screen overflow-hidden -my-5">
            <div className="grid grid-cols-1 ">
                <div className="w-92 bg-[#0D5466] pb-4 pt-8 px-4">
                    <SearchBarComp processSearch={setSearch}/>
                </div>
                <div className="w-92 bg-[#0D5466] overflow-y-auto px-4 h-screen">
                    <SuratList data={processSearch} />
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <div className="h-max bg-[#0D5466] px-6 pt-7 shadow-lg rounded-b-2xl">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h1 className="text-2xl font-bold font-philosopher text-white">
                                {detailSurat.namaLatin}
                            </h1>
                            <p className="text-white ms-2 opacity-80">
                                ({detailSurat.arti})
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl shadow-lg">
                            <audio className="h-12" controls src={detailSurat.audioFull?.["04"]} />
                        </div>
                    </div>
                    <div className="mb-5 mt-2 text-sm text-white text-justify opacity-70" dangerouslySetInnerHTML={{ __html: detailSurat.deskripsi }}/>
                </div>
                {
                    loading ? (
                        <div className="text-center my-50">
                            <Spinner aria-label="Default status example" /> Sedang Mengambil Data.....
                        </div>
                    ) : (
                        <div className="overflow-y-auto px-6 py-4">
                            <AyatList data={detailSurat.ayat} />
                        </div>
                    )
                }
                
            </div>
        </div>
    )
}