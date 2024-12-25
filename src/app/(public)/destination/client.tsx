"use client";

import DestinationHighlight from "./Home/DestinationHighlight";
import LocalDestination from "./Home/Local";
// import LocalDestination from "./Home/Local";

const ClientCommopment = () => {
    return (
        <div className="w-full flex-center">
            <div className="w-full max-w-[1192px]">
                <DestinationHighlight />
                <LocalDestination />
            </div>
        </div>
    );
};
export default ClientCommopment;
