"use client";

import { IAuthor } from "@/models/author";
import DestinationGallery from "./Components/DestinationGallery";

const ClientCommopment = ({ topDestination }: { topDestination: IAuthor[] }) => {
    return (
        <div className="w-full flex-center">
            <div className="w-full max-w-[1192px] px-4">
                <DestinationGallery galleyDatas={topDestination} galleryTitle="Địa phương" columnInRow={6} />
            </div>
        </div>
    );
};
export default ClientCommopment;
