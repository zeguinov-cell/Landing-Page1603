import { IconIconoirArrowLeft1 } from "../../../../icons/IconIconoirArrowLeft1";
import { IconIconoirArrowRight1 } from "../../../../icons/IconIconoirArrowRight1";

export const Feedback = (): JSX.Element => {
  return (
    <div className="absolute top-[8416px] left-[calc(50.00%_-_719px)] w-[1440px] h-[696px]">
      <div className="absolute top-[41px] left-[calc(50.00%_-_720px)] w-[1440px] h-[655px] bg-[linear-gradient(180deg,rgba(57,205,215,1)_0%,rgba(7,125,133,1)_100%)]" />

      <div className="flex flex-col w-[800px] items-start absolute top-[418px] left-80 bg-white rounded-[20px] overflow-hidden shadow-[0px_0px_6px_#00000012,0px_10px_15px_-3px_#0000001a]">
        <div className="flex flex-col items-start gap-4 p-8 relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex items-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex flex-col items-start relative flex-1 grow">
              <div className="relative self-stretch mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-orange text-2xl text-center tracking-[0] leading-[38.4px]">
                Fernanda Cecconi
              </div>

              <div className="relative self-stretch [font-family:'Roboto',Helvetica] font-normal text-blue-gray600 text-base text-center tracking-[0] leading-[22.4px]">
                Product Manager na DASA
              </div>
            </div>
          </div>

          <p className="text-black text-lg text-center leading-[28.8px] relative self-stretch [font-family:'Roboto',Helvetica] font-normal tracking-[0]">
            No momento atual, a digitalização é o que vai garantir experiências
            únicas para os clientes e aumento de eficiência. O cliente precisa
            ser atendido quando, como e onde ele quiser.
          </p>
        </div>
      </div>

      <div className="inline-flex items-center justify-center p-3 absolute top-[493px] left-72 rounded-[100px] shadow-[0px_4px_6.8px_#00000040] bg-[linear-gradient(180deg,rgba(255,112,45,1)_0%,rgba(175,57,1,1)_100%)]">
        <IconIconoirArrowLeft1 className="!relative !w-6 !h-6" />
      </div>

      <div className="inline-flex items-center justify-center p-3 absolute top-[493px] left-[1104px] rounded-[100px] shadow-[0px_4px_6.8px_#00000040] bg-[linear-gradient(180deg,rgba(255,112,45,1)_0%,rgba(175,57,1,1)_100%)]">
        <IconIconoirArrowRight1 className="!relative !w-6 !h-6" />
      </div>

      <img
        className="absolute top-0 left-[calc(50.00%_-_720px)] w-[1440px] h-[314px]"
        alt="Ellipse"
        src="/img/ellipse-434.svg"
      />

      <div className="absolute top-[244px] left-[calc(50.00%_-_68px)] w-[136px] h-[136px] flex items-center justify-center bg-[#ffffff] rounded-[68px] border-4 border-solid border-orange">
        <div className="mt-[-0.7px] h-[35px] ml-px w-[103px] bg-[url(/img/vector-96.svg)] bg-[100%_100%]" />
      </div>

      <img
        className="absolute top-64 left-[calc(50.00%_+_126px)] w-[94px] h-[94px]"
        alt="Group"
        src="/img/group-34766.png"
      />

      <img
        className="absolute top-64 left-[calc(50.00%_-_220px)] w-[94px] h-[94px]"
        alt="Group"
        src="/img/group-34769.png"
      />

      <img
        className="absolute top-[226px] left-[calc(50.00%_+_278px)] w-[94px] h-[94px]"
        alt="Group"
        src="/img/group-34767.png"
      />

      <div className="absolute top-[226px] left-[348px] w-[94px] h-[94px] flex bg-[#ffffff] rounded-[47px] border-4 border-solid border-orange">
        <img
          className="mt-[35px] w-[69px] h-6 ml-3"
          alt="Unimed"
          src="/img/unimed-1.svg"
        />
      </div>

      <img
        className="absolute top-[186px] left-[calc(50.00%_+_430px)] w-[94px] h-[94px]"
        alt="Group"
        src="/img/group-34768.png"
      />

      <div className="absolute top-[186px] left-[calc(50.00%_-_524px)] w-[94px] h-[94px] flex items-center justify-center bg-[#ffffff] rounded-[47px] border-4 border-solid border-orange">
        <div className="mt-[-0.2px] h-[23.79px] w-[70px] bg-[url(/img/vector-97.svg)] bg-[100%_100%]" />
      </div>

      <div className="w-[1280px] items-center gap-6 absolute top-20 left-[calc(50.00%_-_640px)] flex flex-col">
        <div className="items-center gap-4 self-stretch w-full flex flex-col relative flex-[0_0_auto]">
          <p className="relative self-stretch mt-[-1.00px] [font-family:'Campton-Bold',Helvetica] font-bold text-black text-[40px] text-center tracking-[0] leading-[44.0px]">
            Histórias reais de clientes reais
          </p>
        </div>

        <p className="relative self-stretch [font-family:'Roboto',Helvetica] font-normal text-black text-xl text-center tracking-[0] leading-[36.0px]">
          Veja o que nossos clientes falam sobre nossa solução digital.
        </p>
      </div>
    </div>
  );
};
