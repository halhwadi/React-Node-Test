import { FormControl, Input, InputAdornment } from "@mui/material";
import { CFormSelect } from "@coreui/react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../../redux/action/user";
import validator from "email-validator";
import { PiEyeSlashThin, PiEyeThin } from "react-icons/pi";
import { pakistanCities } from "../../constant";

const Signup = () => {
    const PasswordButtonInitialStyle = { opacity: 0 };

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isFetching } = useSelector((state) => state.user);

    const [userData, setUserData] = useState({
        firstName: "",
        lastName: "",
        username: "",
        phone: "",
        email: "",
        city: "",
        password: "",
    });

    const [inputError, setInputError] = useState({
        firstName: "",
        lastName: "",
        username: "",
        phone: "",
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordButton, setShowPasswordButton] = useState(PasswordButtonInitialStyle);

    const handleChange = (field, value) => {
        setUserData((pre) => ({ ...pre, [field]: value }));

        // Clear field error dynamically while typing
        setInputError((pre) => {
            switch (field) {
                case "firstName":
                    return { ...pre, firstName: value.length >= 3 ? "" : pre.firstName };
                case "lastName":
                    return { ...pre, lastName: value.length >= 3 ? "" : pre.lastName };
                case "username":
                    return { ...pre, username: value.length >= 3 ? "" : pre.username };
                case "email":
                    return { ...pre, email: validator.validate(value) ? "" : pre.email };
                case "phone":
                    return { ...pre, phone: value.length >= 10 ? "" : pre.phone };
                case "password":
                    return { ...pre, password: value.length >= 6 ? "" : pre.password };
                default:
                    return pre;
            }
        });
    };

    const validateForm = () => {
        const { firstName, lastName, username, email, phone, password } = userData;
        let errors = {};

        if (!firstName) errors.firstName = "First Name is required";
        else if (firstName.length < 3) errors.firstName = "First Name must be at least 3 characters";

        if (!lastName) errors.lastName = "Last Name is required";
        else if (lastName.length < 3) errors.lastName = "Last Name must be at least 3 characters";

        if (!username) errors.username = "Username is required";
        else if (username.length < 3) errors.username = "Username must be at least 3 characters";

        if (email && !validator.validate(email)) errors.email = "Please enter a valid email";

        if (!phone) errors.phone = "Phone number is required";
        else if (phone.length < 10) errors.phone = "Phone number must be at least 10 digits";

        if (!password) errors.password = "Password is required";
        else if (password.length < 6) errors.password = "Password must be at least 6 characters";

        setInputError(errors);

        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            dispatch(register(userData, navigate)).then(() => {
                alert("Account Created Successfully. Please Login");
            });
        }
    };

    const handleToggleVisibility = (e) => {
        e.preventDefault();
        setShowPassword((pre) => !pre);
    };

    const changeBackgroundColor = () => {
        setShowPasswordButton({ ...showPasswordButton, opacity: 1 });
    };

    return (
        <div className="font-primary w-full h-full bg-[#F6F9FA]">
            <div className="md:opacity-100 opacity-0 left-0 bottom-[-4%] absolute h-[52%] w-[25%]">
                <img src="/images/login-1.png" />
            </div>
            <div className="pb-10">
                <div className="flex justify-center pt-8">
                    <img className="h-12" src="/background/A-consultant-logo.png" />
                </div>
                <div className="flex justify-center pt-6 pl-0 ml-0 rounded-lg">
                    <div className="w-96 h-auto shadow-xl rounded bg-white">
                        <p className="text-xl text-slate-500 tracking-wide flex justify-center pt-6">
                            Create New Account
                        </p>
                        <p className="flex justify-center pt-2 font-Mulish text-slate-500 text-xs">
                            Sign up for your new account today!
                        </p>
                        <form
                            onSubmit={handleSubmit}
                            className="flex flex-col gap-[12px] w-auto pl-[2rem] pt-[1rem]"
                        >
                            <div className="flex flex-col gap-6">
                                <Input
                                    type="text"
                                    value={userData.firstName}
                                    onChange={(e) => handleChange("firstName", e.target.value)}
                                    placeholder="First Name"
                                    variant="standard"
                                    className="w-[20rem] h-[40px] px-[8px]"
                                />
                                {inputError.firstName && (
                                    <span className="text-red-500 text-xs">{inputError.firstName}</span>
                                )}

                                <Input
                                    type="text"
                                    value={userData.lastName}
                                    onChange={(e) => handleChange("lastName", e.target.value)}
                                    placeholder="Last Name"
                                    variant="standard"
                                    className="w-[20rem] h-[40px] px-[8px]"
                                />
                                {inputError.lastName && (
                                    <span className="text-red-500 text-xs">{inputError.lastName}</span>
                                )}

                                <Input
                                    type="text"
                                    value={userData.username}
                                    onChange={(e) => handleChange("username", e.target.value)}
                                    placeholder="Username"
                                    variant="standard"
                                    className="w-[20rem] h-[40px] px-[8px]"
                                />
                                {inputError.username && (
                                    <span className="text-red-500 text-xs">{inputError.username}</span>
                                )}

                                <FormControl>
                                    <CFormSelect
                                        value={userData.city}
                                        onChange={(e) => handleChange("city", e.target.value)}
                                        className="w-[20rem] h-[40px] px-[8px] border-b-[1px] p-2 border-[#c1c1c1] cursor-pointer text-black"
                                    >
                                        <option value={""}>City</option>
                                        {pakistanCities.map((city, key) => (
                                            <option key={key} value={city}>
                                                {city}
                                            </option>
                                        ))}
                                    </CFormSelect>
                                </FormControl>

                                <Input
                                    type="number"
                                    value={userData.phone}
                                    onChange={(e) => handleChange("phone", e.target.value)}
                                    placeholder="Phone"
                                    variant="standard"
                                    className="w-[20rem] h-[40px] px-[8px]"
                                />
                                {inputError.phone && (
                                    <span className="text-red-500 text-xs">{inputError.phone}</span>
                                )}

                                <Input
                                    type="email"
                                    value={userData.email}
                                    onChange={(e) => handleChange("email", e.target.value)}
                                    placeholder="Email"
                                    variant="standard"
                                    className="w-[20rem] h-[40px] px-[8px]"
                                />
                                {inputError.email && (
                                    <span className="text-red-500 text-xs">{inputError.email}</span>
                                )}

                                <FormControl>
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        value={userData.password}
                                        onChange={(e) => handleChange("password", e.target.value)}
                                        onKeyDown={changeBackgroundColor}
                                        placeholder="Password"
                                        variant="standard"
                                        className="w-[20rem] h-[40px] px-[8px]"
                                        startAdornment={
                                            <InputAdornment position="start">
                                                <button
                                                    style={showPasswordButton}
                                                    onClick={handleToggleVisibility}
                                                    className="absolute right-0"
                                                >
                                                    {showPassword ? (
                                                        <PiEyeSlashThin className="text-[25px] m-2 text-black" />
                                                    ) : (
                                                        <PiEyeThin className="text-[25px] m-2 text-black" />
                                                    )}
                                                </button>
                                            </InputAdornment>
                                        }
                                    />
                                </FormControl>
                                {inputError.password && (
                                    <span className="text-red-500 text-xs">{inputError.password}</span>
                                )}
                            </div>

                            <button
                                type="submit"
                                className={`w-[20rem] hover:bg-[#45b8e2] mt-4 p-[6px] rounded-lg transition-all text-white font-medium tracking-wider ${isFetching ? "bg-[#17a2b8] cursor-not-allowed" : "bg-[#20aee3]"
                                    }`}
                            >
                                {isFetching ? "Submitting..." : "Sign Up"}
                            </button>

                            <p className="font-Mulish font-light text-slate-500 pl-10">
                                Already have an account?
                                <Link to="/auth/login" className="text-sky-400 hover:text-sky-600">
                                    {" "}
                                    Login
                                </Link>
                            </p>
                            <br />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
