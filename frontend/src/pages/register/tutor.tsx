
import { addToast, Button, Form, Input } from "@heroui/react";
import { ChangeEvent, ReactEventHandler, useEffect, useState } from "react";
import { useTutorContext } from "@/contexts/TutorContext";

import { TransparentGridCursor } from "@/components/ui/transparent-grid-cursor";
import { BackgroundBeams } from "@/components/ui/background-beams";

export default function TutorRegistration() {
  const { createTutor } = useTutorContext();
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 500); // Half second delay

    return () => clearTimeout(timer);
  }, []);

  const [error, setError] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [passwordCheck, setPasswordCheck] = useState<string>("");

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoading(true);
    const result = await createTutor(formData);

    if (result) {
      addToast({
        title: "tutor created",
        color: "success",
        shouldShowTimeoutProgress: true,
        variant: "solid",
        timeout: 3000,
        classNames: {
            base: "bg-green-900", // Using Tailwind
            title: "text-green-400",
            description: "text-green-500", // Targets the main container
          },
        
      });
      console.log("Success toast called");
    } else {
      addToast({
        title: "error creating a tutor",
        description: "email already in use",
        timeout: 3000,
        shouldShowTimeoutProgress: true,
        color: "default",
        variant: "solid",
        classNames: {
          base: "bg-[rgba(38,40,40,0.95)]", // Using Tailwind
          title: "text-gray-200",
          description: "text-gray-300", // Targets the main container
        }, // Add this
      });
    }

    setFormData({
        firstname : "",
        lastname : "",
        email : "",
        password : "",
    })

    setIsLoading(false);
  };
  return (
    <>
      <div className="min-h-screen min-w-screen bg-neutral-900 flex flex-row items-center justify-center z-4 ">
        <div className="absolute min-h-screen min-w-screen z-1">
          <div className="absolute inset-0 z-0 bg-black">
            <TransparentGridCursor />
            <div className="absolute inset-0 z-15">
              <BackgroundBeams />
            </div>
          </div>
        </div>
        <div className="relative min-w-[30%] min-h-[80%] flex flex-col items-center justify-center z-10 bg-black/60 border border-white/10 rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.5)] p-20">
          <Form
            className="w-full max-w-xs flex flex-col gap-3"
            onSubmit={onSubmitHandler}
          >
            <p
              className="min-w-full text-3xl font-bold text-center bg-clip-text text-transparent 
      bg-linear-to-b from-neutral-400 to-white tracking-wide drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
            >
              REGISTRATION FORM
            </p>

            <div className="flex flex-row gap-x-2">
              <Input
                isRequired
                type="text"
                // placeholder="First Name"
                name="firstname"
                label="First Name"
                size="lg"
                variant="underlined"
                labelPlacement="inside"
                value={formData.firstname}
                onChange={onChangeHandler}
              />
              <Input
                isRequired
                type="text"
                // placeholder="Last Name"
                name="lastname"
                label="Last Name"
                size="lg"
                variant="underlined"
                labelPlacement="inside"
                onChange={onChangeHandler}
                value={formData.lastname}
              />
            </div>
            <Input
              isRequired
              type="email"
              label="Email"
              size="lg"
              name="email"
              isClearable
              labelPlacement="outside"
              variant="underlined"
              value={formData.email}
              onChange={onChangeHandler}
            />
            <Input
              isRequired
              type="password"
              label="Password"
              size="lg"
              name="password"
              isClearable
              labelPlacement="outside"
              variant="underlined"
              value={formData.password}
              onChange={onChangeHandler}
            />
            <Input
              isRequired
              type="password"
              label="Re-Enter"
              size="lg"
              name="passwordCheck"
              isClearable
              labelPlacement="outside"
              variant="underlined"
              value={passwordCheck}
              onChange={(e) => setPasswordCheck((prev) => e.target.value)}
            />

            <Button
              className="self-start mt-4 bg-linear-to-r "
              variant="shadow"
              type="submit"
              isLoading={isLoading}
            >
              {isLoading ? "Loading" : "SUBMIT"}
            </Button>
          </Form>
        </div>
        {/* <div className="min-w-[40%] flex flex-col items-center justify-center z-5 bg-black/50 rounded-lg p-6">
          <Form
            className="w-full max-w-xs flex flex-col gap-2"
            onSubmit={onSubmitHandler}
          >
            <p className="min-w-full text-3xl font-bold text-center bg-clip-text text-transparent bg-linear-to-b from-neutral-400 to-white ">
              REGISTRATION FORM
            </p>
          </Form>
        </div> */}
      </div>
    </>
  );
}
