function ItemEmpty(props) {
    return (
        <svg width={88} height={88} viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path
                d="M77.684 88H10.309C4.619 88-.004 83.376-.004 77.687V19.25c0-5.69 4.624-10.313 10.313-10.313h67.375c5.689 0 10.312 4.624 10.312 10.313v58.437c0 5.69-4.623 10.313-10.312 10.313z"
                fill="#F3F4F6"
            />
            <path d="M87.996 30.422h-88V19.25c0-5.69 4.624-10.313 10.313-10.313h67.375c5.689 0 10.312 4.624 10.312 10.313v11.172z" fill="#D1D5DB" />
            <path
                d="M65.652 17.187a4.298 4.298 0 01-4.297-4.297V4.297A4.298 4.298 0 0165.653 0a4.298 4.298 0 014.297 4.297v8.593a4.298 4.298 0 01-4.297 4.297zM22.34 17.187a4.298 4.298 0 01-4.297-4.297V4.297A4.298 4.298 0 0122.34 0a4.298 4.298 0 014.297 4.297v8.593a4.298 4.298 0 01-4.297 4.297z"
                fill="#F3F4F6"
            />
            <path
                d="M43.996 37.726c-11.866 0-21.484 9.619-21.484 21.485s9.618 21.484 21.484 21.484c11.866 0 21.485-9.618 21.485-21.484 0-11.866-9.619-21.485-21.485-21.485zm4.051 36.696h-8.15V66.65h8.15v7.772zm-.806-11.041H40.75L39.328 44h9.334l-1.42 19.38z"
                fill="#D1D5DB"
            />
        </svg>
    );
}
function EventEmpty({ text }: { text: string }) {
    return (
        <div className={`flex-col h-[300px] items-center justify-center gap-6 mt-4 flex bg-gray-50 p-10 rounded-md sm:mt-0`}>
            <ItemEmpty />
            <div className="text-[16px] color-[#808080] text-center">{text}</div>
        </div>
    );
}

export default EventEmpty;
