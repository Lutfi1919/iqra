import { TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";

export default function SearchBarComp({ processSearch }) {
    return (
        <>
            <div className="md:w-80">
                <TextInput className="[&_input]:bg-[#0D5466] border-1 rounded-lg border-[#BC832A] [&_input]:rounded-lg font-philosopher" id="email4" type="text" icon={IoIosSearch} placeholder="Cari nama surat..." required onKeyUp={(e) => processSearch(e.target.value)} />
            </div>
        </>
    )
}