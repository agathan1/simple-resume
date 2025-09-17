import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/magicui/blur-fade";
import type { ContentProps } from "@/lib/typeData";
import { ArrowUpRight } from "lucide-react";

const ContentComponent = ({
  data,
  modalPicture,
  children,
}: ContentProps) => {
  // const navigate = useNavigate();
  // const [isOpen, setIsOpen] = React.useState(false);

  // function clicked() {
  //   setIsOpen(!isOpen)
  // }

  // {
  //   data?.map((item) => {
  //     if (item.isPending) {
  //       children;
  //     }
  //   });
  // }
  // console.log("data", data);

  return (
    <main className="flex flex-col items-center mt-8">
      <section className=" min-w-[90%] text-center flex flex-col space-y-4">
        {data?.map((item) =>
          item.isPending ? (
            <Dialog key={item.id}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="border-2 border-black bg-[#fefefe] p-2 shadow-[4px_4px_0px_#0D0D0D] hover:bg-[#bcbcbc] text-primary  duration-150 active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                >
                  {item.name}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px] h-fill bg-transparent border-none shadow-none gap-0">
                <DialogTitle className="bg-white w-full rounded-xl">
                  <p className="p-4 font-poppins-jakarta">
                    Opss.. Maaf, Project ini masih dalam tahap pengembangan.
                    Jika tetap ingin melihatnya silahkan klik {""}
                    <span className="font-bold">"Show the project" </span>
                    dibawah
                  </p>
                </DialogTitle>
                <div className="bg-white size-4 mx-auto rotate-45 z-10 relative bottom-2 "></div>
                <BlurFade delay={0.5 * 0.05} inView>
                  <img
                    loading="lazy"
                    src={modalPicture}
                    alt="img"
                    className="size-full"
                  />
                </BlurFade>
                <section className="flex justify-around bg-[#fefefe] p-4 rounded-b-xl font-jakarta max-sm:gap-2 gap-6">
                  <a
                    className="flex-1 flex items-center justify-center text-center rounded-lg text-xs min-h-[40px] font-semibold border-2 border-black bg-[#fefefe] p-2 shadow-[4px_4px_0px_#0D0D0D] hover:bg-[#bcbcbc] text-primary duration-150 active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                    href={item.link}
                    // target="_blank"
                    rel="noreferrer"
                  >
                    Show the project
                    <ArrowUpRight />
                  </a>
                  <DialogClose className="flex-1 bg-red-600 rounded-lg cursor-pointer w-full border-2 min-h-[40px] max-md:h-[50px]  border-black p-2 shadow-[4px_4px_0px_#0D0D0D] text-white font-jakarta font-semibold  duration-150 active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                    Close
                  </DialogClose>
                </section>
              </DialogContent>
            </Dialog>
          ) : (
            <div key={item.id}>{children && children(item)}</div>
          )
        )}
      </section>
    </main>
    // <main className="flex flex-col items-center mt-8">
    //   <section className=" min-w-[90%] text-center flex flex-col space-y-4">
    //     {data?.map((item) => (
    //         <Button onClick={() => {window.location.href = item.link}} className="border-2 border-black bg-[#fefefe] p-2 shadow-[4px_4px_0px_#0D0D0D] hover:bg-[#bcbcbc] text-primary  duration-150 active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
    //             {item.title}
    //         </Button>
    //     ))}
    //   </section>
    // </main>
  );
};

export default ContentComponent;
