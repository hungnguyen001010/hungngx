"use client";

import React, { useState } from "react";
import { DatePicker, Button, Form } from "antd";
import moment from "moment";
import { useAuth } from "@/providers/auth";

interface EditableDatePickerProps {
    label: string;
    value: string;
}

const EditableDatePicker: React.FC<EditableDatePickerProps> = ({ label, value }) => {
    const [isEditable, setIsEditable] = useState(false);
    const [dateValue, setDateValue] = useState(moment(value));
    const [tempDateValue, setTempDateValue] = useState(moment(value));
    const { t } = useAuth();

    const handleEditClick = () => {
        setTempDateValue(dateValue);
        setIsEditable(true);
    };

    const handleCancelClick = () => {
        setIsEditable(false);
        setTempDateValue(dateValue);
    };

    const handleConfirmClick = () => {
        setDateValue(tempDateValue);
        setIsEditable(false);
    };

    const handleChange = (date: moment.Moment | null) => {
        if (date) {
            setTempDateValue(date);
        }
    };

    return (
        <Form.Item label={label}>
            <div className="flex flex-col">
                <div className="flex items-center justify-between w-full">
                    <DatePicker
                        value={tempDateValue}
                        onChange={handleChange}
                        disabled={!isEditable}
                        className={isEditable ? "" : "pointer-events-none bg-transparent border-none"}
                    />
                    {!isEditable && (
                        <Button type="link" onClick={handleEditClick} className="ml-2">
                            {t("share.edit")}
                        </Button>
                    )}
                </div>
                {isEditable && (
                    <div className="flex gap-2 mt-2">
                        <Button type="link" onClick={handleCancelClick}>
                            {t("share.cancel")}
                        </Button>
                        <Button type="link" onClick={handleConfirmClick}>
                            {t("new.confirm")}
                        </Button>
                    </div>
                )}
            </div>
        </Form.Item>
    );
};

export default EditableDatePicker;
