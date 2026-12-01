// ============================================================
//  BEADS N CHARMS — Lazily-injected modals
//  The order-success modal and the admin forms (product, category,
//  discount) used to sit in the public DOM on every page. They are
//  injected only when needed now, so the storefront first paint is
//  lighter and admin markup never enters the tab order for shoppers.
//  Admin workflows are unchanged: openPFM/openCFM/openDiscountModal
//  call ensureAdminModals() first; placeOrder calls
//  ensureSuccessModal() first.
// ============================================================

const SUCCESS_MODAL_HTML = `<!-- SUCCESS MODAL -->
<div class="modal-bg" id="successModal">
  <div class="modal-box">
    <div class="modal-icon">🎉</div>
    <div class="modal-title">Order Placed!</div>
    <div class="modal-id" id="successOrderId">ORD-000000</div>
    <div class="modal-sub">Thank you for shopping with Beads N Charms! Confirmation sent to your email. We'll confirm via WhatsApp shortly. ✨</div>
    <button class="btn-fill" onclick="closeModal('successModal');navigate('home')" style="border-radius:50px;padding:14px 32px;font-size:13px">Continue Shopping</button>
  </div>
</div>

`;

const ADMIN_MODALS_HTML = `<!-- PRODUCT FORM MODAL -->
<div class="modal-form" id="productFormModal">
  <div class="modal-form-inner" style="max-width:620px">
    <div class="modal-form-hdr">
      <h3 id="pfmTitle">Add Product</h3>
      <button onclick="closePFM()" style="font-size:20px;color:var(--lt);background:none;border:none;cursor:pointer">✕</button>
    </div>
    <input type="hidden" id="pfmId">
    <div class="form-row">
      <div class="form-field"><label class="form-label">Name <span style="color:var(--sale)">*</span></label><input type="text" class="form-input" id="pfmName" placeholder="Pearl Beaded Bracelet"></div>
      <div class="form-field"><label class="form-label">Category <span style="color:var(--sale)">*</span></label><select class="form-input" id="pfmCat"></select></div>
    </div>
    <div class="form-row">
      <div class="form-field"><label class="form-label">Price (PKR) <span style="color:var(--sale)">*</span></label><input type="number" class="form-input" id="pfmPrice" placeholder="850" min="1"></div>
      <div class="form-field"><label class="form-label">Stock Quantity</label><input type="number" class="form-input" id="pfmStockQty" placeholder="25" min="0"></div>
    </div>
    <div class="form-field"><label class="form-label">Description</label><textarea class="form-input" id="pfmDesc" rows="3" placeholder="Describe the piece…"></textarea></div>
    <div class="form-field"><label class="form-label">Tags (comma separated)</label><input type="text" class="form-input" id="pfmTags" placeholder="bracelet, beaded, purple"></div>

    <!-- Image upload -->
    <div class="form-field">
      <label class="form-label">Product Image</label>
      <div id="pfmCurrentImg" style="margin-bottom:10px;display:none">
        <img id="pfmCurrentImgEl" style="width:80px;height:80px;object-fit:cover;border-radius:10px;border:1px solid var(--b3)">
        <span style="font-size:11px;color:var(--lt);margin-left:8px">Current image</span>
      </div>
      <input type="file" id="pfmImage" accept="image/*" style="width:100%;padding:10px;border:1.5px dashed rgba(196,168,216,.5);border-radius:10px;font-size:13px;cursor:pointer">
      <div style="font-size:11px;color:var(--lt);margin-top:4px">Uploads to Supabase Storage. Replaces emoji display.</div>
    </div>

    <div class="form-field"><label class="form-label">Emoji / Icon</label><div class="emoji-row" id="emojiPicker"></div><input type="text" class="form-input" id="pfmEmoji" style="margin-top:8px" placeholder="Or type emoji"></div>
    <div class="form-field"><label class="form-label">Card Colour</label><div class="color-row" id="colorPicker"></div></div>

    <div style="display:flex;gap:24px;margin-bottom:18px;flex-wrap:wrap">
      <label class="toggle-switch"><input type="checkbox" id="pfmInstock" checked><div class="ts-track"><div class="ts-thumb"></div></div><span class="ts-label">In Stock</span></label>
      <label class="toggle-switch"><input type="checkbox" id="pfmFeatured"><div class="ts-track"><div class="ts-thumb"></div></div><span class="ts-label">Featured</span></label>
      <label class="toggle-switch"><input type="checkbox" id="pfmOnSale" onchange="togglePFMSale()"><div class="ts-track"><div class="ts-thumb"></div></div><span class="ts-label">On Sale</span></label>
      <label class="toggle-switch"><input type="checkbox" id="pfmHasVariants" onchange="togglePFMVariants()"><div class="ts-track"><div class="ts-thumb"></div></div><span class="ts-label">Has Variants</span></label>
    </div>
    <div id="pfmSaleFields" style="display:none">
      <div class="form-field"><label class="form-label">Discount %</label><input type="number" class="form-input" id="pfmSalePct" min="1" max="90" placeholder="20" oninput="previewPFMSale()"></div>
      <p id="pfmSalePreview" style="font-size:13px;color:var(--sale);font-weight:600;margin-bottom:14px"></p>
    </div>
    <div id="pfmVariantsFields" style="display:none">
      <div class="form-field">
        <label class="form-label">Variants (JSON format)</label>
        <textarea class="form-input" id="pfmVariantsList" rows="4" placeholder='[{"name":"Size","options":["S","M","L"]},{"name":"Color","options":["Purple","Pink"]}]'></textarea>
        <div style="font-size:11px;color:var(--lt);margin-top:4px">Each variant needs a name and options array.</div>
      </div>
    </div>

    <div style="display:flex;gap:12px;margin-top:8px">
      <button class="btn-fill" onclick="savePFM()" style="flex:1;padding:14px;border-radius:var(--r50);font-size:13px;font-weight:600">Save Product</button>
      <button class="btn-outline" onclick="closePFM()" style="padding:14px 24px;border-radius:var(--r50);font-size:13px">Cancel</button>
    </div>
  </div>
</div>

<!-- CATEGORY FORM MODAL -->
<div class="modal-form" id="catFormModal">
  <div class="modal-form-inner" style="max-width:420px">
    <div class="modal-form-hdr">
      <h3 id="cfmTitle">Add Category</h3>
      <button onclick="closeCFM()" style="font-size:20px;color:var(--lt);background:none;border:none;cursor:pointer">✕</button>
    </div>
    <input type="hidden" id="cfmId">
    <div class="form-field"><label class="form-label">Name <span style="color:var(--sale)">*</span></label><input type="text" class="form-input" id="cfmName" placeholder="e.g. Anklets"></div>
    <div class="form-field"><label class="form-label">Description</label><input type="text" class="form-input" id="cfmDesc" placeholder="Short description"></div>
    <div class="form-field"><label class="form-label">Emoji <span style="color:var(--sale)">*</span></label><div class="emoji-row" id="catEmojiPicker"></div><input type="text" class="form-input" id="cfmEmoji" style="margin-top:8px" placeholder="Or type emoji"></div>
    <div style="display:flex;gap:12px">
      <button class="btn-fill" onclick="saveCFM()" style="flex:1;padding:14px;border-radius:var(--r50);font-size:13px;font-weight:600">Save Category</button>
      <button class="btn-outline" onclick="closeCFM()" style="padding:14px 24px;border-radius:var(--r50);font-size:13px">Cancel</button>
    </div>
  </div>
</div>

<!-- DISCOUNT CODE FORM MODAL -->
<div class="modal-form" id="discountFormModal">
  <div class="modal-form-inner" style="max-width:460px">
    <div class="modal-form-hdr">
      <h3>Add Discount Code</h3>
      <button onclick="closeModal('discountFormModal')" style="font-size:20px;color:var(--lt);background:none;border:none;cursor:pointer">✕</button>
    </div>
    <div class="form-field"><label class="form-label">Code <span style="color:var(--sale)">*</span></label><input type="text" class="form-input" id="dcCode" placeholder="SAVE20" style="text-transform:uppercase"></div>
    <div class="form-row">
      <div class="form-field"><label class="form-label">Type <span style="color:var(--sale)">*</span></label>
        <select class="form-input" id="dcType">
          <option value="percent">Percentage Off</option>
          <option value="fixed">Fixed Amount Off</option>
          <option value="free_delivery">Free Delivery</option>
        </select>
      </div>
      <div class="form-field"><label class="form-label">Value (% or PKR)</label><input type="number" class="form-input" id="dcValue" placeholder="20"></div>
    </div>
    <div class="form-row">
      <div class="form-field"><label class="form-label">Min Order (PKR)</label><input type="number" class="form-input" id="dcMinOrder" placeholder="0"></div>
      <div class="form-field"><label class="form-label">Max Uses (blank = unlimited)</label><input type="number" class="form-input" id="dcMaxUses" placeholder="∞"></div>
    </div>
    <div class="form-field"><label class="form-label">Expires (optional)</label><input type="date" class="form-input" id="dcExpires"></div>
    <div style="display:flex;gap:12px">
      <button class="btn-fill" onclick="saveDiscountCode()" style="flex:1;padding:14px;border-radius:var(--r50);font-size:13px;font-weight:600">Create Code</button>
      <button class="btn-outline" onclick="closeModal('discountFormModal')" style="padding:14px 24px;border-radius:var(--r50);font-size:13px">Cancel</button>
    </div>
  </div>
</div>

`;

function ensureSuccessModal() {
  if (!document.getElementById('successModal')) {
    document.body.insertAdjacentHTML('beforeend', SUCCESS_MODAL_HTML);
  }
}

function ensureAdminModals() {
  if (!document.getElementById('productFormModal')) {
    document.body.insertAdjacentHTML('beforeend', ADMIN_MODALS_HTML);
  }
}
