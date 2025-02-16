import { createClient } from '@/utils/supabase/server';
import Link from 'next/link';

export default async function UserProfile() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();

  return (
    <div className="flex justify-center w-5xl gap-10 mt-[8vh] text-gray-600">
      <section className="w-80">
        <ul>
          <li className="bg-gray-100 hover:bg-gray-200 transition-all duration-200">
            <Link href={'/user/profile/'}>
              <p className="p-3">Profile</p>
            </Link>
          </li>
          <li className="bg-gray-100 mt-3 hover:bg-gray-200 transition-all duration-200">
            <Link href={'/user/profile/wishlists'}>
              <p className="p-3">Wishlists</p>
            </Link>
          </li>
          <li className="bg-gray-100 mt-3 hover:bg-gray-200 transition-all duration-200">
            <Link href={'/user/profile/orders'}>
              <p className="p-3">Orders</p>
            </Link>
          </li>
        </ul>
      </section>
      <section className="">
        <h1 className="text-2xl mb-5">Account Information</h1>
        <div className="w-80 m-auto">
          <div className="flex w-80 justify-between bg-gray-100 p-3">
            <h1 className="cursor-default">E-mail address</h1>
            <Link
              href="/user/profile/details"
              className="cursor-not-allowed"
              aria-disabled
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </Link>
          </div>
          <div className="mt-3">
            <p>
              <span className="font-bold">Email:</span>
              &nbsp;{data?.user?.email}
            </p>
          </div>
        </div>
        <div className="w-80 m-auto mt-5">
          <div className="flex w-80 justify-between bg-gray-100 p-3">
            <h1 className="cursor-default">Billing Address</h1>
            <Link href="/user/profile/edit/billing-address">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </Link>
          </div>
          <div className="mt-3">
            <p>
              <span className="font-bold">Billing Address:</span>
              &nbsp;Please edit to add your default billing address.
            </p>
          </div>
        </div>
        <div className="w-80 m-auto mt-5">
          <div className="flex w-80 justify-between bg-gray-100 p-3">
            <h1 className="cursor-default">Shipping Address</h1>
            <Link href="/user/profile/edit/shipping-address">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </Link>
          </div>
          <div className="mt-3">
            <p>
              <span className="font-bold">Shipping Address:</span>
              &nbsp;Please edit to add your default shipping address.
            </p>
          </div>
        </div>
        <div className="w-80 m-auto mt-5">
          <div className="flex w-80 justify-between bg-gray-100 p-3">
            <h1 className="cursor-default">Contact Details</h1>
            <Link href="/user/profile/edit/contact-number">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                />
              </svg>
            </Link>
          </div>
          <div className="mt-3">
            <p>
              <span className="font-bold">Contact No:</span>
              &nbsp;Please edit to add your contact no.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
