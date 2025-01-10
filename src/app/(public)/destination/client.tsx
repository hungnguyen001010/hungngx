"use client";

import { IAuthor } from "@/models/author";
import LocalDestination from "./Home/Local";
import DestinationGallery from "./Components/DestinationGallery";
// import LocalDestination from "./Home/Local";

const ClientCommopment = ({ topDestination }: { topDestination: IAuthor[] }) => {
    return (
        <div className="w-full flex-center">
            <div className="w-full max-w-[1192px] px-4">
                <DestinationGallery galleyDatas={topDestination} galleryTitle="Destination Highlight" columnInRow={6} />
                <LocalDestination />
            </div>
        </div>
    );
};
export default ClientCommopment;
