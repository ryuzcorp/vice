// The photos page: an upload card plus a newest-first feed. The feed shows
// the newest upload first; an empty feed invites the first upload.
import { Form, Link, useForm } from "@ilha/void";
import * as stylex from "@stylexjs/stylex";
import { alert } from "coatx/alert";
import { button } from "coatx/button";
import { card, cardContent, cardDescription, cardHeader, cardTitle } from "coatx/card";
import { field, fieldDescription, fieldError, fieldLabel } from "coatx/field";
import { input } from "coatx/input";
import { colors, radii } from "coatx/tokens.stylex";
import { muted } from "coatx/typography";

import type { Props } from "./photos.server.ts";

type Photo = Props["photos"][number];

// Page chrome in StyleX (stack, feed, photo frame); surfaces, controls,
// and callouts are coatx recipes.
const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  feed: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  figure: {
    marginBlock: 0,
    marginInline: 0,
    overflow: "hidden",
  },
  image: {
    aspectRatio: "16 / 9",
    display: "block",
    objectFit: "cover",
    width: "100%",
  },
  caption: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
    paddingBlock: "0.75rem",
    paddingInline: "1rem",
  },
  captionText: {
    fontSize: "0.875rem",
    lineHeight: 1.5,
    marginBlock: 0,
    overflowWrap: "break-word",
  },
  empty: {
    alignItems: "center",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    paddingBlock: "2rem",
    textAlign: "center",
  },
  emptyTitle: {
    fontSize: "1.125rem",
    fontWeight: 500,
    lineHeight: 1.4,
    marginBlock: 0,
  },
  fileButton: {
    "::file-selector-button": {
      backgroundColor: colors.secondary,
      borderRadius: radii.sm,
      borderStyle: "none",
      color: colors.secondaryForeground,
      fontSize: "0.875rem",
      fontWeight: 600,
      marginRight: "0.75rem",
      paddingBlock: "0.375rem",
      paddingInline: "0.75rem",
    },
  },
});

function PhotoCard({ photo }: { photo: Photo }) {
  const caption = photo.caption === "" ? "A photo shared in this app" : photo.caption;
  return (
    <figure class={card({ class: stylex.attrs(styles.figure).class })}>
      <img
        src={`/photos/${photo.key}`}
        alt={caption}
        class={stylex.attrs(styles.image).class}
        loading="lazy"
      />
      <figcaption class={stylex.attrs(styles.caption).class}>
        <p class={stylex.attrs(styles.captionText).class}>{caption}</p>
        <p class={muted()}>{photo.created_at}</p>
      </figcaption>
    </figure>
  );
}

export default function PhotosPage({ photos, storageReady, signedIn }: Props) {
  const form = useForm("/photos", { caption: "", photo: null as File | null });

  function onFileChange(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    form.setData("photo", input.files?.[0] ?? null);
  }

  return (
    <div class={stylex.attrs(styles.stack).class}>
      <section aria-label="Upload a photo" class={card()}>
        <div class={cardHeader()}>
          <h1 class={cardTitle()}>Photos</h1>
          <p class={cardDescription()}>Share a photo with everyone who opens this app.</p>
        </div>
        <div class={cardContent()}>
          {storageReady ? null : (
            <p role="alert" class={alert({ variant: "destructive" })}>
              <span>
                Photo storage is not set up yet. The app owner needs to add the R2 binding, then
                redeploy.
              </span>
            </p>
          )}
          {signedIn ? (
            <Form form={form} enctype="multipart/form-data" class={stylex.attrs(styles.form).class}>
              <div class={field()}>
                <label class={fieldLabel()} for="photo-caption">
                  Caption
                </label>
                <input
                  id="photo-caption"
                  name="caption"
                  type="text"
                  maxlength={280}
                  placeholder="Say something about this photo"
                  autocomplete="off"
                  value={form.data.caption as string}
                  oninput={(event) =>
                    form.setData("caption", (event.currentTarget as HTMLInputElement).value)
                  }
                  class={input()}
                />
              </div>
              <div class={field()}>
                <label class={fieldLabel()} for="photo-file">
                  Image
                </label>
                <input
                  id="photo-file"
                  name="photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                  onchange={onFileChange}
                  aria-invalid={form.errors.photo ? true : undefined}
                  class={input({ class: stylex.attrs(styles.fileButton).class })}
                />
                {form.errors.photo ? (
                  <p class={fieldError()}>{form.errors.photo}</p>
                ) : (
                  <p class={fieldDescription()}>JPEG, PNG, WebP, GIF, or AVIF, up to 10 MB.</p>
                )}
              </div>
              {form.error ? (
                <p role="alert" class={alert({ variant: "destructive" })}>
                  <span>{form.error.message}</span>
                </p>
              ) : null}
              <button type="submit" disabled={form.pending} class={button()}>
                {form.pending ? "Uploading…" : "Upload photo"}
              </button>
            </Form>
          ) : (
            <p class={cardDescription()}>
              Only members can post.{" "}
              <Link href="/sign-in" class={button({ variant: "link" })}>
                Sign in to post
              </Link>
            </p>
          )}
        </div>
      </section>
      <section aria-label="Photo feed" class={stylex.attrs(styles.feed).class}>
        {photos.length === 0 ? (
          <div class={card()}>
            <div class={stylex.attrs(styles.empty).class}>
              <p role="status" class={stylex.attrs(styles.emptyTitle).class}>
                No photos yet
              </p>
              <p class={cardDescription()}>
                {signedIn
                  ? "Be the first to share one — pick an image above and tap Upload photo."
                  : "Be the first to share one — sign in to post the first photo."}
              </p>
            </div>
          </div>
        ) : (
          photos.map((photo) => <PhotoCard key={photo.key} photo={photo} />)
        )}
      </section>
    </div>
  );
}
