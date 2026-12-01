import { SOCIAL_LINKS } from "./SocialIcons";

export default function SocialSidebar() {
    return (
        <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col">
            {SOCIAL_LINKS.map(({ name, href, label, Icon, hover }) => (
                <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className={`bg-primary text-white p-3 transition-all duration-300 ease-in-out hover:pl-6 hover:pr-4 flex items-center justify-center ${hover} first:rounded-tr-lg last:rounded-br-lg shadow-lg hover:shadow-xl`}
                >
                    <Icon className="w-6 h-6" />
                </a>
            ))}
        </div>
    );
}
