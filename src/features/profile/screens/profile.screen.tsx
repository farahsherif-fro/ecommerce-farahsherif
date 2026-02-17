import ProfileHero from "../components/profileHero";
import Settings from "../components/settings";
export default function ProfileScreen() {
  return (
    <>
      <main className="bg-gray-100/30">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 p-4">
          <div className="lg:col-span-1">
            {" "}
            <ProfileHero />
          </div>
          <div className="lg:col-span-3">
            <Settings />
          </div>
        </div>
      </main>
    </>
  );
}
