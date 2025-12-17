import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import {AddToCartButton} from './AddToCartButton';
import {useVariantUrl} from '~/lib/variants';

/**
 * @param {{
 *   product:
 *     | CollectionItemFragment
 *     | ProductItemFragment
 *     | RecommendedProductFragment;
 *   loading?: 'eager' | 'lazy';
 * }}
 */
export function ProductItem({product, loading}) {
  const variantUrl = useVariantUrl(product.handle);
  const image = product.featuredImage;
  const firstVariant = product.variants?.nodes?.[0];
  const canAddToCart = Boolean(firstVariant?.id && firstVariant.availableForSale);
  const hasVariant = Boolean(firstVariant?.id);

  return (
    <div className="flex h-full flex-col gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 shadow-[var(--shadow-sm)]">
      <Link key={product.id} prefetch="intent" to={variantUrl} className="block">
        {image && (
          <Image
            alt={image.altText || product.title}
            aspectRatio="4/5"
            data={image}
            loading={loading}
            sizes="(min-width: 45em) 360px, 100vw"
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] transition-transform duration-150 ease-out hover:-translate-y-[2px] hover:shadow-[var(--shadow-sm)]"
          />
        )}
      </Link>
      <div className="flex flex-col gap-2">
        <h4 className="truncate text-base font-semibold tracking-tight">
          {product.title}
        </h4>
        <div className="text-sm text-[var(--color-muted)]">
          <Money data={product.priceRange.minVariantPrice} />
        </div>
        {hasVariant ? (
          <AddToCartButton
            disabled={!canAddToCart}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold bg-black text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            lines={[
              {
                merchandiseId: firstVariant?.id ?? '',
                quantity: 1,
              },
            ]}
          >
            {canAddToCart ? 'Add to cart' : 'Sold out'}
          </AddToCartButton>
        ) : (
          <Link
            to={variantUrl}
            prefetch="intent"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--color-border)] px-4 py-3 text-sm font-semibold text-[var(--color-fg)] transition hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            View product
          </Link>
        )}
      </div>
    </div>
  );
}

/** @typedef {import('storefrontapi.generated').ProductItemFragment} ProductItemFragment */
/** @typedef {import('storefrontapi.generated').CollectionItemFragment} CollectionItemFragment */
/** @typedef {import('storefrontapi.generated').RecommendedProductFragment} RecommendedProductFragment */
