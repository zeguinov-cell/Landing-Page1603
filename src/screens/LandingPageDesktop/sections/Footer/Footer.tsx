export const Footer = (): JSX.Element => {
  return (
    <footer className="flex flex-col w-[1440px] items-center absolute left-0 bottom-0 bg-grey">
      <div className="flex items-start gap-[125px] px-[165px] py-16 relative self-stretch w-full flex-[0_0_auto] bg-grey">
        <div className="inline-flex flex-col items-start gap-10 relative flex-[0_0_auto] overflow-hidden">
          <div className="flex flex-col w-[200px] items-start gap-2.5 pt-0 pb-4 px-0 relative flex-[0_0_auto]">
            <div className="relative w-[196.26px] h-[64.24px]">
              <img
                className="absolute top-[9px] left-[29px] w-[115px] h-[55px]"
                alt="Subtract"
                src="/img/subtract-2.svg"
              />

              <img
                className="absolute top-[19px] left-0 w-[33px] h-[34px]"
                alt="Subtract"
                src="/img/subtract-3.svg"
              />

              <div className="absolute top-0 left-[131px] [font-family:'Campton-Bold',Helvetica] font-bold text-[#ffffff] text-[12.5px] tracking-[-0.37px] leading-[11.8px]">
                Digital
                <br />
                Made
                <br />
                Accessible
              </div>
            </div>
          </div>

          <div className="inline-flex flex-col items-center gap-2 relative flex-[0_0_auto]">
            <p className="relative w-[350px] mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
              Reduza chamadas ao call center em até 20% com DMA One. Implantação
              em até 10 dias, sem esforço de TI.
            </p>
          </div>

          <img
            className="relative flex-[0_0_auto]"
            alt="Social links"
            src="/img/social-links.svg"
          />
        </div>

        <div className="inline-flex items-start gap-[30px] relative flex-[0_0_auto] mr-[-4.00px]">
          <div className="inline-flex flex-col items-start gap-6 relative flex-[0_0_auto]">
            <div className="relative w-40 mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#ffffff] text-xl tracking-[0] leading-7">
              Produto
            </div>

            <div className="inline-flex flex-col items-start gap-3 relative flex-[0_0_auto]">
              <div className="relative w-40 mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Como funciona
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Planos
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Piloto gratuito
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Funcionalidades
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Testimonials
              </div>
            </div>
          </div>

          <div className="inline-flex flex-col items-start gap-6 relative flex-[0_0_auto]">
            <div className="relative w-40 mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#ffffff] text-xl tracking-[0] leading-7">
              Empresa
            </div>

            <div className="inline-flex flex-col items-start gap-3 relative flex-[0_0_auto]">
              <div className="relative w-40 mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Sobre nós
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Soluções
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                Cases
              </div>

              <div className="relative w-40 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-sm tracking-[0] leading-5">
                DMA na midia
              </div>
            </div>
          </div>

          <div className="inline-flex flex-col items-start gap-6 relative flex-[0_0_auto]">
            <div className="relative w-40 mt-[-1.00px] [font-family:'Roboto',Helvetica] font-semibold text-[#ffffff] text-xl tracking-[0] leading-7">
              Fale conosco
            </div>

            <div className="inline-flex items-center gap-4 relative flex-[0_0_auto]">
              <button className="all-[unset] box-border inline-flex items-center justify-center pl-4 pr-3 py-3 relative flex-[0_0_auto] rounded-[100px] shadow-shadow-dark-s bg-[linear-gradient(180deg,rgba(48,216,49,1)_0%,rgba(25,114,26,1)_100%)]">
                <img
                  className="relative w-[18px] h-[18px]"
                  alt="Icon"
                  src="/img/icon.svg"
                />

                <div className="px-2 py-0 inline-flex items-center justify-center relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Campton-Medium',Helvetica] font-medium text-[#ffffff] text-base tracking-[0.50px] leading-6 whitespace-nowrap">
                    Continuar no WhatsApp
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-[1280px] items-center gap-6 px-0 py-6 relative flex-[0_0_auto] bg-grey border-t [border-top-style:solid] border-[#828282]">
        <p className="relative flex-1 [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-[22.4px]">
          © 2026 DMA Technology and Digital S.A. All rights reserved.
        </p>

        <div className="flex items-center justify-end gap-6 relative flex-1 grow">
          <div className="inline-flex items-center gap-2 px-0 py-3 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-[22.4px] whitespace-nowrap">
              Privacidade
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-0 py-3 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#ffffff] text-base tracking-[0] leading-[22.4px] whitespace-nowrap">
              Termos de uso
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
