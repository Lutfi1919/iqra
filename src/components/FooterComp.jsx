"use client";
import {
  Footer,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from "flowbite-react";
import { BsGithub, BsInstagram, BsLinkedin } from "react-icons/bs";

export default function FooterComp() {
  return (
    <Footer container className="relative rounded-t-[60px] bg-[#BC832A]! shadow-[0px_-10px_15px_3px_rgba(0,0,0,0.1)]">
      <div className="w-full">
        <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1">
          <div>
            <h1 className="text-7xl font-avenue text-white ms-10 mt-6">Iqra</h1>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6 me-10">
            <div className="font-philosopher">
              <FooterTitle title="about" className="font-avenue!"/>
              <FooterLinkGroup col>
                <FooterLink href="#">Flowbite</FooterLink>
                <FooterLink href="#">Tailwind CSS</FooterLink>
              </FooterLinkGroup>
            </div>
            <div className="font-philosopher">
              <FooterTitle title="Follow me" className="font-avenue!"/>
              <FooterLinkGroup col>
                <FooterLink href="https://github.com/Lutfi1919">Github</FooterLink>
                <FooterLink href="#">LinkedIn</FooterLink>
                <FooterLink href="#">Instagram</FooterLink>
              </FooterLinkGroup>
            </div>
            <div className="font-philosopher">
              <FooterTitle title="Legal" className="font-avenue!"/>
              <FooterLinkGroup col>
                <FooterLink href="#">Privacy Policy</FooterLink>
                <FooterLink href="#">Terms &amp; Conditions</FooterLink>
              </FooterLinkGroup>
            </div>
          </div>
        </div>
        <FooterDivider className="bg-[#0D5466]!"/>
        <div className="w-full sm:flex px-10 sm:items-center sm:justify-between">
          <FooterCopyright href="#" by="Flowbite™" year={2026} className="text-white! font-philosopher"/>
          <div className="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <FooterIcon href="#" icon={BsLinkedin} className="text-white!"/>
            <FooterIcon href="https://github.com/Lutfi1919" icon={BsGithub} className="text-white!"/>
            <FooterIcon href="#" icon={BsInstagram} className="text-white!"/>
          </div>
        </div>
      </div>
    </Footer>
  );
}