import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProfileCard from "../components/ProfileCard";
import { ProfileData } from "@/models/ProfileData";
import { getProfile } from "@/services/api";
import Navbar from "../components/Navbar";

function Profile() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<ProfileData | null>(null);

  useEffect(() => {
    const showProfile = async () => {
      try {
        const response = await getProfile();
        setUserData(new ProfileData(response.data));
      } catch {
        navigate("/login");
      }
    };
    showProfile();
  }, [navigate]);

  return (
    <div>
      <Navbar />
      <div className="pt-20 p-4">
        {userData && <ProfileCard profile={userData} />}
      </div>
    </div>
  );
}

export default Profile;
