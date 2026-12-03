
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const GoogleSuccess = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(
            window.location.search
        );

        const token = params.get("token");

        if (token) {
            localStorage.setItem("token", token);

            toast.success("Google Login Successfully!");

            navigate("/dashboard", { replace: true });
        } else {
            toast.error("Google Login Faileds");
            navigate("/login", { replace: true });
        }
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center">
            <p>Google Login Processing...</p>
        </div>
    );
};

export default GoogleSuccess;
