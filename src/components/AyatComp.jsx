import { Card } from "flowbite-react";

export default function AyatComp({ item }) {
    return (
        <Card className="bg-transparent! backdrop-blur-[1.5px] border-[#BC832A]! shadow-2xl">
            <div className="flex justify-between">
                <h5 className="text-2xl me-5 text-md font-avenue flex justify-center rounded-full border-1 border-[#BC832A] w-8 h-8 text-black">
                    <span className="mt-0.5">
                        {item.nomorAyat.toLocaleString('ar-SA')}
                    </span>
                </h5>
                <h1 dir="rtl" className="arabic text-2xl">{item.teksArab}</h1>
            </div>
            <p className="font-philosopher">
                {item.teksLatin}
            </p>
            <p className="font-philosopher text-gray-600">
                {item.teksIndonesia}
            </p>
        </Card>
    )
}