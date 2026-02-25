import chefImg from "../assets/chef-claude-icon.png";

export default function Header() {
  return (
    <header className="flex justify-center w-full space-x-3 py-4 bg-white items-center shadow-2xs h-20">
      <img src={chefImg} alt="chef image" width={50} />
      <div className="text-2xl font-medium">Generate Recipe</div>
    </header>
  );
}
