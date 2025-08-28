import {ToDo} from "@/components/ToDo/ToDo";

export default function Home() {
    return (
        <div className="flex flex-col justify-center items-center w-full h-full ">
            <div className="text-8xl text-red-200">
                <p>todos</p>
            </div>
            <div className="min-w-[750px]">
                <ToDo/>
            </div>
        </div>
    );
}
