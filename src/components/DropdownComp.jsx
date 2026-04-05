import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropdownComp({ processSort }) {
    return (
        <Dropdown className="mt-3 md:w-50" color="alternative" label="Urutkan surat" dismissOnClick={false}>
            <DropdownItem className="rounded-sm" onClick={() => processSort("alfabet menurun")}>Urutan Menaik</DropdownItem>
            <DropdownItem className="rounded-sm" onClick={() => processSort("alfabet menaik")}>Urutan Menurun</DropdownItem>
            <DropdownItem className="rounded-sm" onClick={() => processSort("surat terbanyak")}>Surat Terbanyak</DropdownItem>
            <DropdownItem className="rounded-sm" onClick={() => processSort("surat tersedikit")}>Surat Tersedikit</DropdownItem>
        </Dropdown>
    )
}