import ProfileSidebar from "@/components/Profile/ProfileSidebar";
import ProfileInfo from "@/components/Profile/ProfileInfo";
import OrderHistory from "@/components/Profile/OrderHistory"

export default function ProfilePage() {
  return (
    <div className="max-w-9xl mx-20 px-4 py-12 ">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div className="md:col-span-1">
          <ProfileSidebar />
        </div>

        <div className="md:col-span-3 flex flex-col gap-6">
          <ProfileInfo />
          <OrderHistory />
        </div>

      </div>
    </div>
  );
}