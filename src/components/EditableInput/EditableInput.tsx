"use client";

import React, { useState } from "react";
import { Input, Button, Form, DatePicker, Radio, Select } from "antd";
import moment from "moment";
import dayjs from "@/utils/dayutils";
import { useAuth } from "@/providers/auth";
import { textIncludes } from "@/utils/common-utils";

interface EditableInputProps {
    label: string;
    value: string;
    type?: "input" | "date" | "radio" | "select";
    icon: React.ReactNode;
    allowClear?: boolean;
    options?: { value: string; label: string }[];
    checkValid?: (text: string) => string;
    onChange?: (text: string) => void;
}

const EditableInput: React.FC<EditableInputProps> = ({ label, value, icon, type = "input", options = null, checkValid, onChange, allowClear = false }) => {
    const [isEditable, setIsEditable] = useState(false);
    const [inputValue, setInputValue] = useState(value);
    const [tempValue, setTempValue] = useState(value);
    const [error, setError] = useState<string>("");
    const { t } = useAuth();

    const handleEditClick = () => {
        setTempValue(inputValue);
        setIsEditable(true);
    };

    const handleCancelClick = () => {
        setIsEditable(false);
        setTempValue(inputValue);
    };

    const handleConfirmClick = () => {
        const valueNew = tempValue?.trim() || "";
        if (checkValid) {
            const err = checkValid(valueNew);
            if (err) {
                setError(err);
                return;
            }
        }
        setError("");
        setInputValue(valueNew);
        setIsEditable(false);
        if (onChange) {
            onChange(valueNew);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTempValue(e.target.value);
        if (e.target.value != tempValue) {
            setError("");
        }
    };

    const handleChangeDate = (_, dateString) => {
        setTempValue(dateString);
        setError("");
    };

    const handleChangeValue = e => {
        setTempValue(e);
        setError("");
    };
    return (
        <Form.Item
            className="mt-6 w-full"
            label={
                <div className="flex items-center">
                    {icon && <div className="mr-2">{icon}</div>}
                    {label}
                </div>
            }
        >
            <div className="flex flex-col">
                <div className="flex items-center justify-between w-full">
                    {type == "input" && (
                        <Input
                            value={tempValue}
                            readOnly={!isEditable}
                            status={error ? "error" : undefined}
                            placeholder="Chưa có thông tin"
                            onChange={handleChange}
                            className={isEditable ? "" : "readonly-input"}
                        />
                    )}
                    {type == "date" && (
                        <DatePicker
                            value={tempValue ? dayjs(tempValue) : undefined}
                            onChange={handleChangeDate}
                            readOnly={!isEditable}
                            className={isEditable ? "w-full" : "readonly-input"}
                        />
                    )}
                    {type == "radio" && (
                        <Radio.Group
                            disabled={!isEditable}
                            className={isEditable ? "" : "readonly-input"}
                            value={tempValue}
                            onChange={e => {
                                handleChangeValue(e.target.value);
                            }}
                        >
                            {options?.map((e, idx) => (
                                <Radio key={idx} value={e.value}>
                                    {e.label}
                                </Radio>
                            ))}
                        </Radio.Group>
                    )}
                     {type == "select" && (
                        <Select
                            disabled={!isEditable}
                            className={isEditable ? "" : "readonly-input"}
                            value={tempValue}
                            allowClear={allowClear}
                            showSearch
                            filterOption={(input, option) => textIncludes(option.label, input) || textIncludes(option.value, input)}
                            onChange={e => {
                                handleChangeValue(e);
                            }}
                            options={options?.map((e ,idx) => ({
                                value: e.value,
                                label: e.label,
                                text: e.label
                            }))}
                        >
                        </Select>
                    )}
                    {!isEditable && (
                        <Button type="default" onClick={handleEditClick} className="ml-2">
                            {t('share.edit')}
                        </Button>
                    )}
                </div>
                {error && (
                    <div
                        className="flex justify-start gap-2 mt-1 text-[#ff4d4f]"
                        style={{
                            fontSize: "12px",
                        }}
                    >
                        {error}
                    </div>
                )}
                {isEditable && (
                    <div className="flex justify-end gap-2 mt-2">
                        <Button color="primary" variant="filled" className="text-primary" onClick={handleCancelClick}>
                            {t('share.cancel')}
                        </Button>
                        <Button color="primary" variant="solid" className="bg-primary" onClick={handleConfirmClick}>
                            {t('new.confirm')}
                        </Button>
                    </div>
                )}
            </div>
        </Form.Item>
    );
};

export default EditableInput;
