// import ModalUi from "@/components/molecules/ModalUi";
import {DummyData } from "@/lib/DataDummy";
import HanniImg from "@/assets/hanni.png";
import PictOfMe from "@/assets/foto_gua-malang.jpg";
import HeaderComponent from "@/components/molecules/HeaderComponent";
import ContentComponent from "@/components/molecules/ContentComponent";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// import { useGetData } from "../query/project/getData";

export default function LandingPage() {
  // const [isOpen, setIsOpen] = React.useState(false);
  // const [imgLoad, setImgLoad] = React.useState(false);

  // function openModal() {
  //   setIsOpen(!isOpen);
  // }

  // React.useEffect(() => {
  //   const img = new Image();
  //   img.onload = () => {
  //     setImgLoad(true);
  //   };
  //   img.src = HanniImg;
  // }, []);

  // const { data, error, isPending } = useGetData();

  // console.log("data", data?.data);
  // console.log("error", error);
  return (
    <>
      <main className="font-exo text-primary flex flex-col pt-16 ">
        <HeaderComponent MyPicture={PictOfMe} />
        {/* <ContentComponent data={data?.data}/> */}
        {/* <ContentComponent functionModal={openModal} data={DummyData}> */}
        <ContentComponent data={DummyData} modalPicture={HanniImg}>
          {(item) => (
            <section key={item.id} className="flex">
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    // target="_blank"
                    rel="noreferrer"
                    href={item.link}
                    style={{ color: item.color, fontWeight: "bold" }}
                    className={`border-2 w-full rounded-lg border-black bg-[#fefefe] p-2 shadow-[4px_4px_0px_#0D0D0D] hover:bg-[#bcbcbc] duration-150 active:shadow-none active:translate-x-[2px] active:translate-y-[2px]`}
                  >
                    {item.name}
                  </a>
                </TooltipTrigger>
                <TooltipContent className="bg-black">
                  {item.description ? item.description : item.name}
                </TooltipContent>
              </Tooltip>
            </section>
          )}
        </ContentComponent>
        {/* LandingPage */}
      </main>
    </>
  );
}
