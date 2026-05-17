"use client";

import React, { useState } from "react";
import { TiEdit } from "react-icons/ti";

import {
    Button,
    FieldError,
    Input,
    Label,
    Modal,
    TextArea,
    Select,
    TextField,
} from "@heroui/react";
import Deletpage from "./Deletpage";


const EdatingPage = ({ singleData }) => {

    const [isOpen, setIsOpen] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const onOpen = () => setIsOpen(true);

    const onClose = () => setIsOpen(false);

    const onOpenChange = (open) => setIsOpen(open);

    const {
        duration,
        description,
        _id,
        price,
        country,
        destinationName,
    } = singleData;

    const onSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const results = Object.fromEntries(formData.entries());

        try {
            const res = await fetch(
                `${NEXT_PUBLIC_SERVER_UR}/destinations/${_id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(results),
                }
            );

            const data = await res.json();

            if (data.success) {
                onClose();
                setIsSuccess(true);
            }
        } catch (error) {
            console.error("Update failed:", error);
            alert("Something went wrong!");
        }
    };

    return (
        <div>
            {/* Edit Button */}
            <div className="flex justify-center items-center gap-3">
                <Button onPress={onOpen} className="btn">
                    <TiEdit />
                    Edit
                </Button>
                <Deletpage singleData={singleData}></Deletpage>
                
            </div>

            {/* Edit Modal */}
            <Modal
                isOpen={isOpen}
                onOpenChange={onOpenChange}
                scrollBehavior="inside"
            >
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-lg">
                            <Modal.CloseTrigger />

                            <Modal.Header>
                                <Modal.Heading>
                                    Editing Destination
                                </Modal.Heading>
                            </Modal.Header>

                            <Modal.Body className="p-6">
                                <form onSubmit={onSubmit} className="space-y-6">

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        {/* Destination Name */}
                                        <div className="md:col-span-2">
                                            <TextField
                                                defaultValue={destinationName}
                                                name="destinationName"
                                                isRequired
                                            >
                                                <Label>Destination Name</Label>

                                                <Input placeholder="Bali Paradise" />

                                                <FieldError />
                                            </TextField>
                                        </div>

                                        {/* Country */}
                                        <TextField
                                            defaultValue={country}
                                            name="country"
                                            isRequired
                                        >
                                            <Label>Country</Label>

                                            <Input placeholder="Indonesia" />
                                        </TextField>

                                        {/* Category */}
                                        <Select
                                            name="category"
                                            label="Category"
                                            placeholder="Select category"
                                        >
                                            <Select.Item id="Beach">
                                                Beach
                                            </Select.Item>

                                            <Select.Item id="Mountain">
                                                Mountain
                                            </Select.Item>

                                            <Select.Item id="Adventure">
                                                Adventure
                                            </Select.Item>
                                        </Select>

                                        {/* Price */}
                                        <TextField
                                            defaultValue={price}
                                            name="price"
                                            type="number"
                                            isRequired
                                        >
                                            <Label>Price (USD)</Label>

                                            <Input type="number" />
                                        </TextField>

                                        {/* Duration */}
                                        <TextField
                                            defaultValue={duration}
                                            name="duration"
                                            isRequired
                                        >
                                            <Label>Duration</Label>

                                            <Input placeholder="7 Days" />
                                        </TextField>

                                        {/* Description */}
                                        <div className="md:col-span-2">
                                            <TextField
                                                defaultValue={description}
                                                name="description"
                                                isRequired
                                            >
                                                <Label>Description</Label>

                                                <TextArea />
                                            </TextField>
                                        </div>

                                    </div>

                                    {/* Footer */}
                                    <Modal.Footer className="px-0">

                                        <Button
                                            type="button"
                                            variant="flat"
                                            onPress={onClose}
                                        >
                                            Cancel
                                        </Button>

                                        <Button
                                            color="primary"
                                            type="submit"
                                        >
                                            Save Changes
                                        </Button>

                                    </Modal.Footer>

                                </form>
                            </Modal.Body>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>

            {/* Success Modal */}
            <Modal
                isOpen={isSuccess}
                onOpenChange={() => setIsSuccess(false)}
            >
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog>

                            <Modal.Header>
                                Success!
                            </Modal.Header>

                            <Modal.Body>
                                <p>
                                    The destination information has been updated successfully.
                                </p>
                            </Modal.Body>

                            <Modal.Footer>
                                <Button
                                    color="success"
                                    onPress={() => setIsSuccess(false)}
                                >
                                    Awesome
                                </Button>
                            </Modal.Footer>

                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>
        </div>
    );
};

export default EdatingPage;