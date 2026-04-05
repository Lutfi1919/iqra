import SuratComp from "./SuratComp";

export default function SuratList({ data, type, children }) {
    return (
        <div>
            {children}
            {
                type ? (
                    <div className="grid md:grid-cols-3 mt-8 gap-4 px-5 pb-24 md:mt-14 md:px-16">
                        {
                            data.map((item) => (<SuratComp type={true} item={item}/>))
                        }
                    </div>
                ) : (
                    <div className="w-80 flex flex-col gap-1">
                        {
                            data.map((item) => (<SuratComp item={item}/>))
                        }
                    </div>
                )
            }
        </div>
    )
}