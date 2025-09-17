const HeaderComponent = ({MyPicture}: {MyPicture: string}) => {
  // const navigate = useNavigate();

  return (
    <main className="mx-auto flex flex-col items-center space-y-6">
      {/* <div className="size-28 bg-[#bcbcbc] rounded-full"></div> */}
      <img src={MyPicture} alt="me" className="size-32 rounded-full" />
      <section className="font-medium text-[#44444c] text-center space-y-1">
        <p className="text-2xl font-semibold">Gatan.</p>
        <p>Front-End Developer | Junior Web Developer</p>
      </section>
      {/* <section className="space-x-4">
        {sosmedDummy.map((item) => (
          <Button
            className="rounded min-w-[50px] text-[#44444c]  border-2 grayscale hover:grayscale-0 border-black bg-[#fefefe] p-6 shadow-[4px_4px_0px_#0D0D0D]  duration-150 active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
            key={item.id}
            onClick={() => {
              navigate(item.link);
            }}
          >
            <item.icon className="size-6" />
          </Button>
        ))}
      </section> */}
    </main>
  );
};

export default HeaderComponent;