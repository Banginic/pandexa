"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState } from "react";
import { LoadingBTN } from "@/components/index";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Save,
  X,
  Lock,
} from "lucide-react";
import { useMutate } from "@/hooks/useMutate";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { TAGS } from "@/constants/tags";
import { MemberSchema, MemberSchemaType } from "../schemas/memberSchema";
import { createMember } from "../actions/createMember";
import { MemberTypes } from "../types";
import GenderFilterState from "@/features/account/filters/GenderFilterState";
import BatchFilterState from "@/features/batches/filters/BatchFilterState";
import PostFilterState from "@/features/posts/filters/PostFilterState";
import { useRouter } from "next/navigation";

function RegistrationForm() {
  const [postId, setPostId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [gender, setGender] = useState("");
  const [formLevel, setFormLevel] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const router = useRouter();

  const formTitles = ["Members's information", "Registraion"];

  function handleSubmitSuccess() {
    reset();
    setFormLevel(1);
    router.push("/auth/sign-in");
  }

  const { mutate, isPending } = useMutate<MemberTypes, MemberSchemaType>({
    mutationFn: (data) => createMember({ ...data, postId, batchId, gender }),
    queriesToInvalidate: [[TAGS.member]],
    handleSubmitSuccess,
  });

  const {
    handleSubmit,
    register,
    reset,
    watch,
    formState: { errors },
  } = useForm<MemberSchemaType>({
    resolver: zodResolver(MemberSchema),
  });

  const onSubmit = async (data: MemberSchemaType) => {
    mutate(data);
  };

  const firstForm = formLevel >= 0;
  const secondForm = formLevel >= 1;

  // WATCH FORM FIELDS============================================
  const name = watch("name");

  const isFirstFormComplete =
    name?.trim().length >= 3 &&
    gender?.trim().length >= 3 &&
    batchId?.trim().length >= 9 &&
    postId?.trim().length >= 6;

  const DISABLE_FIRST_BUTTON = !isFirstFormComplete;

  function handleNextForm() {
    setFormLevel((prev) => Math.min(prev + 1, formTitles.length - 1));
  }

  function handlePreviousForm() {
    setFormLevel((prev) => Math.max(prev - 1, 0));
  }

  return (
    <Card className="p-4 lg:p-8 w-[98%] max-w-xl mx-auto relative">
      <Button
        onClick={() => router.push("/")}
        variant={"ghost"}
        className="absolute top-4 right-4"
      >
        <X />
      </Button>
      <CardHeader>
        <CardTitle>Members registration form</CardTitle>
        <CardDescription className="text-muted-foreground">
          Register using the form below
        </CardDescription>
      </CardHeader>
      <>
        {/* INDICATORS=================================================================================== */}
        <div className="flex justify-between flex-wrap gap-4 border-b pb-2">
          <h2 className="card-title font-medium text-emerald-500">
            {" "}
            {formTitles[formLevel]}
          </h2>
          <div className="flex mt-2 mx-auto gap-2 items-center">
            <div
              className={`h-1.5 w-14 ${firstForm ? "bg-primary" : "bg-primary/20"} rounded-full`}
            ></div>
            <div
              className={`h-1.5 w-14 ${secondForm ? "bg-primary" : "bg-primary/20"} rounded-full`}
            ></div>
          </div>
        </div>
        <form className="mt-4 " onSubmit={handleSubmit(onSubmit)}>
          {/* FORM 1=============================================================================== */}
          {formLevel === 0 && (
            <div className="">
              <div className="flex flex-col gap-1.5 w-full mb-4">
                <Label className="ml-1.5 text-muted-foreground">
                  Full Name
                </Label>
                <Input
                  {...register("name", { required: true })}
                  placeholder="John Doe"
                  autoComplete="name"
                />
                {errors.name && (
                  <p className="text-red-500 m-1">{errors.name.message}</p>
                )}
              </div>

              <div className="flex justify-between gap-4 mb-4">
                <div className="flex flex-col gap-1.5 w-full">
                  <Label className="ml-1.5 text-muted-foreground">
                    Nickname{" "}
                    <span className="text-xs text-muted-foreground italic">
                      (Optional)
                    </span>
                  </Label>
                  <Input
                    {...register("nickname", { required: true })}
                    placeholder="Aziz"
                    autoComplete="nickname"
                  />
                  {errors.nickname && (
                    <p className="text-red-500 m-1">
                      {errors.nickname.message}
                    </p>
                  )}
                </div>

                <GenderFilterState currentState={gender} setState={setGender} />
              </div>
              <div className="flex justify-between gap-4 mb-4">
                <BatchFilterState
                  currentState={batchId}
                  setState={setBatchId}
                />

                <PostFilterState currentState={postId} setState={setPostId} />
              </div>

              <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
                <Button
                  onClick={handleNextForm}

                  disabled={DISABLE_FIRST_BUTTON}
                  type="button"
                >
                  Next
                  <ArrowRight />
                </Button>
              </div>
            </div>
          )}

          {/* FORM 2=============================================================================== */}
          {formLevel === 1 && (
            <div className="">
              <div className="flex justify-between gap-4 mb-4">
                <div className="flex flex-col gap-1.5 w-full">
                  <Label className="ml-1.5 text-muted-foreground">
                    Phone Number
                  </Label>
                  <Input
                    type="tel"
                    {...register("phone")}
                    placeholder="672640914"
                    autoComplete="phone"
                  />
                  {errors.phone && (
                    <p className="text-red-500 m-1">{errors.phone.message}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5 w-full">
                  <Label className="ml-1.5 text-muted-foreground">Email</Label>
                  <Input
                    type="email"
                    {...register("email", { required: true })}
                    placeholder="example@email.com"
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p className="text-red-500 m-1">{errors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="flex justify-between gap-4 mb-4">
                <div className="flex flex-col gap-1.5 w-full">
                  <Label className="ml-1.5 text-muted-foreground">
                    Address
                  </Label>
                  <Input
                    type="address"
                    {...register("address")}
                    placeholder="Bonaberi Douala"
                    autoComplete="address"
                  />
                  {errors.address && (
                    <p className="text-red-500 m-1">{errors.address.message}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5 w-full">
                  <Label className="ml-1.5 text-muted-foreground">
                    Profession
                  </Label>
                  <Input
                    {...register("profession", { required: true })}
                    placeholder="Nurse"
                   
                  />
                  {errors.profession && (
                    <p className="text-red-500 m-1">
                      {errors.profession.message}
                    </p>
                  )}
                </div>
              </div>
              <div className=" grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-muted-foreground">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      {...register("password", { required: true })}
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 shadow-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-pink-400 m-1">
                      {errors.password.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="confirmPassword"
                    className="text-muted-foreground"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      {...register("confirmPassword", { required: true })}
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 shadow-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-sm text-pink-400 m-1">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap justify-end gap-4 items-center">
                <Button
                  type="button"
                  onClick={handlePreviousForm}
                  variant="outline"
                >
                  <ArrowLeft />
                  Back
                </Button>
                <Button disabled={isPending} type="submit">
                  {isPending ? (
                    <div>
                      <LoadingBTN message="Registering..." />
                    </div>
                  ) : (
                    <>
                      <Save />
                      Register
                    </>
                  )}
                </Button>
              </div>
              <p className="text-xs mt-4 text-right text-yellow-700 dark:text-yellow-300">
                Please review your information again before submiting!
              </p>
            </div>
          )}
        </form>
      </>
    </Card>
  );
}

export default RegistrationForm;
