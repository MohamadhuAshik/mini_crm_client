import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  CalendarDays,
  
} from "lucide-react";


import { useAuth } from "../context/AuthContext";

const UserProfile = () => {

  const { user } = useAuth();



  const profileFields = [
    {
      label: "Full Name",
      value: user?.name,
      icon: User
    },
    {
      label: "Email Address",
      value: user?.email,
      icon: Mail
    },
    {
      label: "Phone Number",
      value: user?.phoneNumber || "Not provided",
      icon: Phone
    },
    {
      label: "Account Role",
      value: user?.role,
      icon: ShieldCheck
    },
    {
      label: "Joined Date",
      value: user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-IN")
        : "Not available",
      icon: CalendarDays
    }
  ];

  return (
    <div className="p-4 md:p-6">


      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          My Profile
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          View your personal account information
        </p>
      </div>


      <div className="max-w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">


        <div className="bg-blue-500 px-6 py-8">
          <div className="flex items-center gap-4">

            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-blue-600">
              <User size={40} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                {user?.name}
              </h2>

              <p className="text-blue-100 text-sm mt-1">
                {user?.email}
              </p>

              <span className="inline-block mt-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold capitalize">
                {user?.role}
              </span>
            </div>

          </div>
        </div>


        <div className="p-6">

          <h3 className="text-lg font-semibold text-slate-800 mb-5">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {profileFields.map((field, index) => {
              const Icon = field.icon;

              return (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 font-medium">
                      {field.label}
                    </p>

                    <p className="text-sm font-semibold text-slate-800 mt-1 wrap-break-word">
                      {field.value || "Not available"}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>

        </div>
      </div>

    </div>
  );
};

export default UserProfile;
