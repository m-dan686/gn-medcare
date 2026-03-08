import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();

    const onSubmit = (data) => {
        // Simulate API call
        console.log(data);
        login({ name: 'Admin', role: 'admin' }); // Mock login
        navigate('/');
    };

    return (
        <div className="flex h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
                <div className="mb-6 text-center">
                    <h1 className="text-2xl font-bold text-blue-600">GN Medcare</h1>
                    <p className="text-gray-500">Sign in to your account</p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">Email Analysis</label>
                        <Input
                            {...register("email", { required: "Email is required" })}
                            placeholder="admin@gnmedcare.com"
                            type="email"
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
                        <Input
                            {...register("password", { required: "Password is required" })}
                            type="password"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
                    </div>
                    <Button type="submit" className="w-full">
                        Sign In
                    </Button>
                </form>
                <div className="mt-4 text-center text-sm text-gray-500">
                    <p>Demo Credentials: Any email / Any password</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
