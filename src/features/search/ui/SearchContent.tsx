import Search from "./Search";

export const SearchContent = () => {
  return (
    <section className="bg-[url('https://media.gettyimages.com/id/1450586459/photo/group-of-people-watching-a-movie-at-the-outdoors-cinema.jpg?s=612x612&w=gi&k=20&c=wDq2G0xa7WGuojehJw4lzCJ4Gxe8AkO9YFwNq6Q3RCY=')] bg-cover bg-center h-[300px]">
      <div className="flex flex-col justify-center h-full gap-4 container-custom">
        <div className="flex flex-col gap-4">
          <h1 className="text-6xl text-white font-bold">Добро пожаловать.</h1>
          <p className="text-white text-2xl">Миллионы фильмов, сериалов и людей. Исследуйте сейчас.</p>
        </div>
        <Search />
      </div>
    </section>
  );
};
