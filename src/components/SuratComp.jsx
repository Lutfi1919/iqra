import { Button, Card } from "flowbite-react";
import { FiMapPin } from "react-icons/fi";
import { IoMdListBox } from "react-icons/io";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function SuratComp({ item, type }) {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate(`/surat/${item.nomor}`);
    };
    
    return (
        <>
            {
                type ? (
                    <Card className="bg-transparent! backdrop-blur-[3px] border-[#BC832A]! hover:text-[#BC832A] shadow-2xl md:hover:-translate-y-1 duration-300">
                        <div className="flex justify-between">
                            <div className="">
                                <h5 className="text-2xl font-philosopher font-bold">
                                    {item.namaLatin} <span className="text-sm text-gray-500">({item.arti})</span>
                                </h5>
                                <p className="text-gray-700 mb-4 font-philosopher">
                                    {item.nama}
                                </p>
                                <div className="flex gap-2">
                                    <p className="border-1 border-[#bd8c3d] w-fit px-3 py-0.5 rounded-2xl font-philosopher text-sm flex text-gray-600"><FiMapPin className="mt-0.5 me-1"/>{item.tempatTurun}</p>
                                    <p className="border-1 border-[#bd8c3d] w-fit px-3 py-0.5 rounded-2xl font-philosopher text-sm flex text-gray-600"><IoMdListBox className="mt-0.5 me-1"/>{item.jumlahAyat}</p>
                                </div>
                            </div>
                            <div className="text-2xl font-avenue p-2">
                                {item.nomor}
                            </div>
                        </div>
                        <Link to={`surat/${item.nomor}`}>
                            <Button className="bg-[#BC832A]! w-full shadow-lg hover:bg-[#cb9f58]! transition-colors cursor-pointer focus:border-0!">
                                Baca
                                <svg className="-mr-1 ml-2 h-4 w-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    fillRule="evenodd"
                                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                />
                                </svg>
                            </Button>
                        </Link>
                    </Card>
                ) : (
                    <Card onClick={handleBack} className="bg-[#BC832A]! cursor-pointer hover:translate-x-1 duration-300">
                        <div className="flex justify-between">
                            <div className="">
                                <h5 className="text-xl text-white font-philosopher font-bold">
                                    {item.namaLatin} <span className="text-xs text-slate-100">({item.arti})</span>
                                </h5>
                                <p className="mb-2 font-philosopher">
                                    {item.nama}
                                </p>
                                <div className="flex gap-1">
                                    <p className="border-1 border-white w-fit px-2 py-0.5 rounded-2xl font-philosopher text-xs flex text-white"><FiMapPin className="mt-0.5 me-1"/>{item.tempatTurun}</p>
                                    <p className="border-1 border-white w-fit px-2 py-0.5 rounded-2xl font-philosopher text-xs flex text-white"><IoMdListBox className="mt-0.5 me-1"/>{item.jumlahAyat}</p>
                                </div>
                            </div>
                            <div className="text-sm text-black font-bold font-avenue p-2">
                                {item.nomor}
                            </div>
                        </div>
                    </Card>
                )
            }
        </>
    )
}