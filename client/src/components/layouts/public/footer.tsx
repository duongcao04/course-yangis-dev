import { CallIcon, FiverrIcon, TiktokIcon, ZaloIcon } from '@/components'
import { useDevice } from '@/hooks'
import { FOOTER_LINKS } from '@/lib'
import { MotionDiv, MotionP } from '@/lib/motion'
import { Button } from '@heroui/react'
import { Link } from '@tanstack/react-router'
import { FacebookIcon, MailIcon, YoutubeIcon } from 'lucide-react'
import { Variants } from 'motion'
import CadsquadLogo from '../../ui/cadsquad-logo'


export const CONTACT_INFORMATIONS = [
    {
        icon: CallIcon,
        contactName: 'Call',
        name: '+84 765 279 228',
        path: 'tel:+84765279228',
        color: '#000000',
    },
    {
        icon: MailIcon,
        contactName: 'Mail',
        name: 'Contact@cadsquad.vn',
        path: 'mailto:contact@cadsquad.vn',
        color: '#888888',
    },
    {
        icon: ZaloIcon,
        contactName: 'Zalo',
        name: 'Zalo.me/0765279228',
        path: 'https://zalo.me/0765279228',
        color: '#0068ff',
    },
    {
        icon: FiverrIcon,
        contactName: 'Fiverr',
        name: 'Fiverr.com/vietnamcsd',
        path: 'https://www.fiverr.com/vietnamcsd',
        color: '#24d366',
    },
]

export const SOCIALS = [
    {
        name: 'Facebook',
        icon: FacebookIcon,
        brandColor: '#0866ff',
        href: 'https://www.facebook.com/CSD.Vie',
    },
    {
        name: 'Youtube',
        icon: YoutubeIcon,
        color: '#ff0133',
        href: 'https://www.youtube.com/@CSDVietnam',
    },
    {
        name: 'Tiktok',
        icon: TiktokIcon,
        color: '#000000',
        href: 'https://www.tiktok.com/@csdvietnam',
    },
]

export function Footer() {
    const currentYear = new Date().getFullYear()

    const groupTitleLineVariants: Variants = {
        init: {
            width: 0,
        },
        animate: {
            width: '40%',
        },
        hover: {
            width: '100%',
        },
    }

    return (
        <div className="max-w-screen xl:mx-20 relative h-full overflow-hidden text-white bg-linear-150 from-primary-900 via-primary-900 to-primary-800 py-10 lg:py-6 px-6 lg:px-14 rounded-t-xl min-h-96">
            <div className="absolute bottom-0 right-0 z-0 object-cover opacity-40">
                <Decorate />
            </div>
            <div className="relative z-10">
                <div className="md:flex items-end justify-between">
                    <div className="xl:flex items-end justify-start gap-5">
                        <CadsquadLogo
                            logoTheme="light"
                            classNames={{
                                logo: 'max-w-[150px] xl:max-w-[200px]',
                            }}
                        />
                        <div className="hidden xl:block h-20 w-px bg-border opacity-30" />
                        <p className="mt-4 xl:mt-0 text-white xl:text-2xl font-semibold font-saira">
                            Global Mechanical Design Partner
                        </p>
                    </div>
                    <div className="mt-5 flex items-end md:items-center justify-start xl:justify-end gap-3 xl:gap-5">
                        <p className="hidden md:block">Follow us on:</p>
                        <ul className="flex items-center justify-start gap-3 xl:gap-4">
                            {SOCIALS.map((soc, idx) => (
                                <li key={idx}>
                                    <SocialButton data={soc} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="lg:grid grid-cols-4 gap-5 mt-10 lg:mt-8 md:mt-6">
                    <ul className="col-span-1 space-y-6">
                        {CONTACT_INFORMATIONS.map((contact, index) => (
                            <li
                                key={index}
                                className="gap-4 overflow-hidden w-fit flex items-center underline-offset-4"
                            >
                                <contact.icon />
                                <MotionP
                                    initial={{
                                        opacity: 0,
                                    }}
                                    animate={{
                                        opacity: 1,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        textDecoration: 'underline',
                                    }}
                                >
                                    <Link
                                        to={contact.path}
                                        target="_blank"
                                        className="overflow-hidden text-white"
                                        title={contact.name}
                                    >
                                        {contact.name}
                                    </Link>
                                </MotionP>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-10 lg:mt-0 col-span-3">
                        <div className="lg:grid grid-cols-3 space-y-10 xl:space-y-0">
                            {FOOTER_LINKS.map((item, index) => {
                                return (
                                    <MotionDiv
                                        key={index}
                                        initial="init"
                                        animate="animate"
                                        whileHover="hover"
                                        className="pb-2 h-fit"
                                    >
                                        <div className="relative pb-1 w-fit">
                                            <p className="text-lg font-semibold cursor-default">
                                                {item.enGroupName}
                                            </p>
                                            <MotionDiv
                                                variants={
                                                    groupTitleLineVariants
                                                }
                                                className="absolute bottom-0 h-0.5 w-[40%] bg-white"
                                            />
                                        </div>
                                        <ul className="mt-5 space-y-3">
                                            {item.children &&
                                                item.children.map(
                                                    (child, index) => {
                                                        return (
                                                            <Link
                                                                key={index}
                                                                title={child.enLabel}
                                                                to={
                                                                    child.href
                                                                }
                                                                className="block hover:underline underline-offset-2 text-sm w-fit"
                                                            >
                                                                {child.enLabel}
                                                            </Link>
                                                        )
                                                    }
                                                )}
                                        </ul>
                                    </MotionDiv>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
            <div
                id="copyright"
                className="border-t border-border text-sm mt-10 xl:mt-5 pt-5"
            >
                <p>
                    Copyright @ {currentYear} by{' '}
                    <Link
                        to={'https://www.cadsquad.vn'}
                        className="hover:underline underline-offset-2"
                    >
                        CADSQUAD
                    </Link>{' '}
                    - All Right Reserved
                </p>
            </div>
        </div>
    )
}

function Decorate() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="998"
            height="1010"
            viewBox="0 0 998 790"
            fill="none"
        >
            <rect
                opacity="0.1"
                width="301.096"
                height="1836.02"
                transform="matrix(0.649399 0.760448 -0.649399 0.760448 1829.29 -337.552)"
                fill="#A3B5DD"
            />
            <rect
                opacity="0.1"
                width="301.096"
                height="1836.02"
                transform="matrix(0.649399 0.760448 -0.649399 0.760448 1192.3 -337.552)"
                fill="#A3B5DD"
            />
        </svg>
    )
}

function SocialButton({ data }: { data: typeof SOCIALS[0] }) {
    const { isSmallView } = useDevice()
    return (
        <Link to={data.href}>
            <Button
                isIconOnly
                className="rounded-full p-0 xl:p-2"
                size={isSmallView ? 'sm' : 'md'}
                variant="ghost"
            >
                <data.icon className="size-4 xl:size-full" />
            </Button>
        </Link>
    )
}