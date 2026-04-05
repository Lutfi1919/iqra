import AyatComp from "./AyatComp"

export default function AyatList({ data }) {
    return (
        <div className="flex flex-col gap-2">
            {
                data.map((item) => (<AyatComp item={item}/>))
            }
        </div>
    )
}