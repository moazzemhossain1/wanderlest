
"use client";
import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import { Button, Card, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { redirect } from "next/navigation";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";



const Login = () => {
    const onSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget)
        const user = Object.fromEntries(formData.entries())
        console.log(user)


        const { data, error } = await authClient.signIn.email({

            email: user.email,
            password: user.password,



        })
        if (data) {
            alert("Create account scssusful")
           redirect("/destinations")

        }
    }
    const handlesingWithGoole = async () => {
            const data = await authClient.signIn.social({
                provider: "google",
    
            })
        }




    return (
        <div className='container max-w-7xl mx-auto flex justify-center my-10'>
            <Card className=" rounded-none   bg-gray-100 shadow-2xl p-10">
                <div>
                    <h3 className="font-bold text-center text-3xl text-green-400">Login Account</h3>
                </div>
                <Form className="flex w-96 flex-col gap-4 " onSubmit={onSubmit}>

                    <TextField
                        isRequired
                        name="email"
                        type="email"
                        validate={(value) => {
                            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                return "Please enter a valid email address";
                            }
                            return null;
                        }}
                    >
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                        <FieldError />
                    </TextField>

                    <TextField
                        isRequired
                        minLength={8}
                        name="password"
                        type="password"
                        validate={(value) => {
                            if (value.length < 8) {
                                return "Password must be at least 8 characters";
                            }
                            if (!/[A-Z]/.test(value)) {
                                return "Password must contain at least one uppercase letter";
                            }
                            if (!/[0-9]/.test(value)) {
                                return "Password must contain at least one number";
                            }
                            return null;
                        }}
                    >
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                        <FieldError />
                    </TextField>
                    <div className="flex  gap-2">
                        <Button className={"rounded-none w-full bg-green-400 hover:bg-blue-400"} type="submit">

                            Login
                        </Button>

                    </div>
                    <div>
                        <Button onClick={handlesingWithGoole} className={"rounded-none w-full bg-green-400 hover:bg-blue-400"}>
                            Login with Goole <FcGoogle />
                        </Button>
                    </div>
                    <div>
                        <Button className={"rounded-none w-full bg-green-400 hover:bg-blue-400"}>
                            Login with Github <FaGithub />
                        </Button>
                    </div>

                </Form>
            </Card>
        </div>
    );
};

export default Login;