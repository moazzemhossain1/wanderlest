"use client";
import { AlertDialog, Button } from "@heroui/react"
import { redirect } from "next/navigation";

const Deletpage = ({singleData}) => {
    const {_id}=singleData;
    const handleDelete=async()=>{
        const res=await fetch(`${NEXT_PUBLIC_SERVER_UR}/destinations/${_id}`,{
            method: "DELETE",
            headers:{
                "Content-Type": "application/json",
            }
            
        })
        const data=await res.json();
        redirect("/destinations")
        console.log(data)
    }
    return (
        <div>
            <AlertDialog>
                <Button className={"rounded-none btn"} >Delete </Button>
                <AlertDialog.Backdrop>
                    <AlertDialog.Container>
                        <AlertDialog.Dialog className="sm:max-w-[400px]">
                            <AlertDialog.CloseTrigger />
                            <AlertDialog.Header>
                                <AlertDialog.Icon status="danger" />
                                <AlertDialog.Heading>Delete project permanently?</AlertDialog.Heading>
                            </AlertDialog.Header>
                            <AlertDialog.Body>
                                <p>
                                    This will permanently delete <strong>{singleData.destinationName}</strong> and all of its
                                    data. This action cannot be undone.
                                </p>
                            </AlertDialog.Body>
                            <AlertDialog.Footer>
                                <Button slot="close" variant="tertiary">
                                    Cancel
                                </Button>
                                <Button onClick={ handleDelete} slot="close" variant="danger">
                                    Delete 
                                </Button>
                            </AlertDialog.Footer>
                        </AlertDialog.Dialog>
                    </AlertDialog.Container>
                </AlertDialog.Backdrop>
            </AlertDialog>

        </div>
    );
};

export default Deletpage;