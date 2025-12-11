import logo from "@/shared/assests/images/footerLogo.svg"
const footerData = [
    {
        title: "Главное",
        items: [
            {
                title: "О TMDB",
                link: "/",
            },
            {
                title: "Связаться с нами",
                link: "/",
            },
            {
                title: "Форумы поддержки",
                link: "/",
            },
            {
                title: "API Documentation",
                link: "/",
            },
            {
                title: "Статус системы",
                link: "/",
            },
        ]
    },
    {
        title: "Участвуйте",
        items: [
            {
                title: "Библия редакторов",
                link: "/",
            },
            {
                title: "Добавить новый фильм",
                link: "/",
            },
            {
                title: "Добавить новый сериал",
                link: "/",
            },
        ]
    },
    {
        title: "Сообщество",
        items: [
            {
                title: "Руководства",
                link: "/",
            },
            {
                title: "Обсуждения",
                link: "/",
            },
            {
                title: "Доска почёта",
                link: "/",
            },
        ]
    },  
    {
        title: "О праве",
        items: [
            {
                title: "Условия использования",
                link: "/",
            },
            {
                title: "Политика конфиденциальности",
                link: "/",
            },
            {
                title: "API Правила использования",
                link: "/",
            },
        ]
    }
]

const Footer = () => {


    return (
        <footer
            className="py-10"
            style={{
                background: "radial-gradient(at 30% top, #031d33 0%, #032541 70%)"
            }}
        >
            <div className="container-custom flex gap-10 justify-center">
                <div className="flex flex-col gap-4">
                    <div className="w-[130px] h-[93px]">
                        <img className="w-full" src={logo} alt="tmdb-logo" />
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                    {footerData.map((item) => (
                        <div key={item.title} className="flex flex-col gap-4">
                            <h3 className="text-white text-2xl font-bold">{item.title}</h3>
                            <ul className="flex flex-col gap-2">
                                {item.items.map((item) => (
                                    <li key={item.title}>
                                        <a href={item.link} className="text-white text-sm">{item.title}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </footer>
    );
};

export default Footer;