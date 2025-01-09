"use client";

import { IAuthor } from "@/models/author";
import DestinationGallery from "../../Components/DestinationGallery";

const DestinationHighlight = ({ topDestination }: { topDestination: IAuthor[] }) => (
    <DestinationGallery galleyDatas={topDestination} galleryTitle="Destination Highlight" columnInRow={5} />
);

export default DestinationHighlight;
