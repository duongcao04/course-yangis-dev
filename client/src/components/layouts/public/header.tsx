import React from "react";
import { Link } from "@tanstack/react-router";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Button,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Badge,
  Avatar
} from "@heroui/react";
import { Search, ShoppingCart, ChevronDown, Menu, Globe } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  // Mock Categories
  const categories = [
    { key: "dev", label: "Development" },
    { key: "business", label: "Business" },
    { key: "finance", label: "Finance & Accounting" },
    { key: "it", label: "IT & Software" },
    { key: "design", label: "Design" },
  ];

  return (
    <Navbar 
      onMenuOpenChange={setIsMenuOpen} 
      maxWidth="xl" 
      classNames={{
        wrapper: "px-4 gap-4",
        item: [
          "flex",
          "relative",
          "h-full",
          "items-center",
          "data-[active=true]:after:content-['']",
          "data-[active=true]:after:absolute",
          "data-[active=true]:after:bottom-0",
          "data-[active=true]:after:left-0",
          "data-[active=true]:after:right-0",
          "data-[active=true]:after:h-[2px]",
          "data-[active=true]:after:rounded-[2px]",
          "data-[active=true]:after:bg-primary",
        ],
      }}
      isBordered
    >
      {/* --- 1. Mobile Toggle & Brand --- */}
      <NavbarContent justify="start">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="lg:hidden"
        />
        <NavbarBrand className="mr-4">
          <Link to="/" className="font-bold text-2xl text-slate-900 tracking-tighter">
            ACADEMY<span className="text-primary">.</span>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      {/* --- 2. Categories Dropdown (Desktop) --- */}
      <NavbarContent className="hidden lg:flex gap-3" justify="start">
        <Dropdown>
          <NavbarItem>
            <DropdownTrigger>
              <Button
                disableRipple
                className="p-0 bg-transparent data-[hover=true]:bg-transparent text-medium font-normal"
                endContent={<ChevronDown size={16} />}
                radius="sm"
                variant="light"
              >
                Categories
              </Button>
            </DropdownTrigger>
          </NavbarItem>
          <DropdownMenu
            aria-label="Course Categories"
            className="w-[340px]"
            itemClasses={{
              base: "gap-4",
            }}
          >
            {categories.map((cat) => (
              <DropdownItem
                key={cat.key}
                description={`Explore ${cat.label} courses`}
                startContent={<Menu size={20} className="text-default-500" />}
              >
                {cat.label}
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>

      {/* --- 3. Search Bar (Center) --- */}
      <NavbarContent as="div" className="hidden sm:flex flex-grow max-w-2xl" justify="center">
        <Input
          classNames={{
            base: "max-w-full h-10",
            mainWrapper: "h-full",
            input: "text-small",
            inputWrapper: "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20 rounded-full",
          }}
          placeholder="Search for anything..."
          size="sm"
          startContent={<Search size={18} />}
          type="search"
        />
      </NavbarContent>

      {/* --- 4. Right Actions (Cart, Auth) --- */}
      <NavbarContent justify="end" className="gap-2">
        {/* Business Links (Hidden on small mobile) */}
        <NavbarItem className="hidden lg:flex">
          <Link to="/" className="text-sm text-foreground hover:text-primary transition-colors">
            Teach on Academy
          </Link>
        </NavbarItem>

        {/* Cart */}
        <NavbarItem>
          <Button isIconOnly variant="light" radius="full">
            <Badge content="2" color="danger" shape="circle" size="sm">
              <ShoppingCart size={24} className="text-foreground-500" />
            </Badge>
          </Button>
        </NavbarItem>

        {/* Auth Buttons */}
        <NavbarItem className="hidden md:flex">
          <Button 
            as={Link} 
            to="/login" 
            variant="bordered" 
            radius="sm" 
            className="font-semibold border-slate-900 text-slate-900"
          >
            Log in
          </Button>
        </NavbarItem>
        <NavbarItem className="hidden md:flex">
          <Button 
            as={Link} 
            to="/signup" 
            color="primary" 
            radius="sm" 
            className="font-semibold bg-slate-900 text-white"
          >
            Sign up
          </Button>
        </NavbarItem>
        
        {/* Language (Optional) */}
        <NavbarItem className="hidden lg:flex">
           <Button isIconOnly variant="bordered" radius="sm" className="border-slate-300">
             <Globe size={20} />
           </Button>
        </NavbarItem>
      </NavbarContent>

      {/* --- 5. Mobile Menu --- */}
      <NavbarMenu>
        {categories.map((item, index) => (
          <NavbarMenuItem key={`${item.key}-${index}`}>
            <Link
              className="w-full text-lg py-2 block"
              to="/"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
        <div className="h-px bg-default-200 my-2" />
        <NavbarMenuItem>
           <Link to="/login" className="w-full text-lg py-2 block text-primary font-semibold">Log In</Link>
        </NavbarMenuItem>
        <NavbarMenuItem>
           <Link to="/signup" className="w-full text-lg py-2 block text-slate-900 font-semibold">Sign Up</Link>
        </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
  );
}