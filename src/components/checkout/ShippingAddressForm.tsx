// ════════════════════════════════════════════════════════════
//   PrimeServe — Shipping Address Form (Step 1)
//   React Hook Form + Zod validation
// ════════════════════════════════════════════════════════════

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '../ui/Input';
import { useCheckoutStore } from '../../stores/checkoutStore';
import type { Address } from '../../types';

// ── Zod Validation Schema ────────────────────────────────

const shippingSchema = z.object({
    companyName: z.string().min(2, 'Company name is required'),
    contactPerson: z.string().min(2, 'Contact person is required'),
    email: z.string().email('Please enter a valid email'),
    phone: z
        .string()
        .min(1, 'Phone number is required')
        .regex(
            /^(\+91[\s-]?)?[6-9]\d{9}$/,
            'Please enter a valid Indian mobile number (e.g. +91 9876543210)'
        ),
    addressLine1: z.string().min(5, 'Address is required'),
    addressLine2: z.string().optional(),
    city: z.string().min(2, 'City is required'),
    state: z.string().min(2, 'State is required'),
    pincode: z
        .string()
        .length(6, 'Pincode must be 6 digits')
        .regex(/^\d{6}$/, 'Pincode must be numeric'),
    gstNumber: z
        .string()
        .optional()
        .refine(
            (val) => !val || /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}[Z]{1}[A-Z0-9]{1}$/.test(val),
            'Invalid GST format (e.g. 06AABCU9603R1ZM)'
        ),
    saveForFuture: z.boolean().optional(),
});

type ShippingFormData = z.infer<typeof shippingSchema>;

// ── Indian States ────────────────────────────────────────

const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Chandigarh',
    'Puducherry', 'Lakshadweep', 'Andaman & Nicobar',
];

// ── City → State Mapping ─────────────────────────────────
// Common Indian cities mapped to their state. Case-insensitive lookup.

const CITY_STATE_MAP: Record<string, string> = {
    // Maharashtra
    mumbai: 'Maharashtra', 'navi mumbai': 'Maharashtra', thane: 'Maharashtra',
    pune: 'Maharashtra', nagpur: 'Maharashtra', nashik: 'Maharashtra',
    aurangabad: 'Maharashtra', solapur: 'Maharashtra', kolhapur: 'Maharashtra',

    // Delhi / NCR
    delhi: 'Delhi', 'new delhi': 'Delhi',
    gurugram: 'Haryana', gurgaon: 'Haryana', faridabad: 'Haryana',
    noida: 'Uttar Pradesh', 'greater noida': 'Uttar Pradesh', ghaziabad: 'Uttar Pradesh',

    // Karnataka
    bengaluru: 'Karnataka', bangalore: 'Karnataka', mysuru: 'Karnataka',
    mysore: 'Karnataka', mangalore: 'Karnataka', hubli: 'Karnataka',

    // Tamil Nadu
    chennai: 'Tamil Nadu', coimbatore: 'Tamil Nadu', madurai: 'Tamil Nadu',
    salem: 'Tamil Nadu', tiruchirappalli: 'Tamil Nadu', trichy: 'Tamil Nadu',

    // Telangana
    hyderabad: 'Telangana', secunderabad: 'Telangana', warangal: 'Telangana',

    // West Bengal
    kolkata: 'West Bengal', howrah: 'West Bengal', durgapur: 'West Bengal',
    siliguri: 'West Bengal', asansol: 'West Bengal',

    // Gujarat
    ahmedabad: 'Gujarat', surat: 'Gujarat', vadodara: 'Gujarat',
    rajkot: 'Gujarat', gandhinagar: 'Gujarat',

    // Rajasthan
    jaipur: 'Rajasthan', jodhpur: 'Rajasthan', udaipur: 'Rajasthan',
    kota: 'Rajasthan', ajmer: 'Rajasthan',

    // Uttar Pradesh
    lucknow: 'Uttar Pradesh', kanpur: 'Uttar Pradesh', agra: 'Uttar Pradesh',
    varanasi: 'Uttar Pradesh', allahabad: 'Uttar Pradesh', prayagraj: 'Uttar Pradesh',
    meerut: 'Uttar Pradesh',

    // Madhya Pradesh
    bhopal: 'Madhya Pradesh', indore: 'Madhya Pradesh', jabalpur: 'Madhya Pradesh',
    gwalior: 'Madhya Pradesh',

    // Kerala
    kochi: 'Kerala', cochin: 'Kerala', thiruvananthapuram: 'Kerala',
    trivandrum: 'Kerala', kozhikode: 'Kerala', calicut: 'Kerala',

    // Punjab
    chandigarh: 'Chandigarh', ludhiana: 'Punjab', amritsar: 'Punjab',
    jalandhar: 'Punjab', patiala: 'Punjab',

    // Bihar
    patna: 'Bihar', gaya: 'Bihar',

    // Odisha
    bhubaneswar: 'Odisha', cuttack: 'Odisha',

    // Assam
    guwahati: 'Assam',

    // Jharkhand
    ranchi: 'Jharkhand', jamshedpur: 'Jharkhand', dhanbad: 'Jharkhand',

    // Chhattisgarh
    raipur: 'Chhattisgarh',

    // Uttarakhand
    dehradun: 'Uttarakhand', haridwar: 'Uttarakhand', rishikesh: 'Uttarakhand',

    // Himachal Pradesh
    shimla: 'Himachal Pradesh', manali: 'Himachal Pradesh',

    // Goa
    panaji: 'Goa', margao: 'Goa', vasco: 'Goa',

    // Andhra Pradesh
    visakhapatnam: 'Andhra Pradesh', vizag: 'Andhra Pradesh',
    vijayawada: 'Andhra Pradesh', tirupati: 'Andhra Pradesh',
};

// ── Component ────────────────────────────────────────────

interface ShippingAddressFormProps {
    onContinue: () => void;
}

export function ShippingAddressForm({ onContinue }: ShippingAddressFormProps) {
    const { shippingAddress, setShippingAddress } = useCheckoutStore();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<ShippingFormData>({
        resolver: zodResolver(shippingSchema),
        defaultValues: shippingAddress
            ? {
                companyName: shippingAddress.companyName,
                contactPerson: shippingAddress.contactPerson,
                email: shippingAddress.email,
                phone: shippingAddress.phone,
                addressLine1: shippingAddress.addressLine1,
                addressLine2: shippingAddress.addressLine2 || '',
                city: shippingAddress.city,
                state: shippingAddress.state,
                pincode: shippingAddress.pincode,
                gstNumber: shippingAddress.gstNumber || '',
                saveForFuture: false,
            }
            : undefined,
    });

    // Auto-detect state when city changes
    const watchedCity = watch('city');

    useEffect(() => {
        if (!watchedCity) return;
        const normalizedCity = watchedCity.trim().toLowerCase();
        const matchedState = CITY_STATE_MAP[normalizedCity];
        if (matchedState) {
            setValue('state', matchedState, { shouldValidate: true });
        }
    }, [watchedCity, setValue]);

    const onSubmit = (data: ShippingFormData) => {
        const address: Address = {
            id: `addr-${Date.now()}`,
            companyName: data.companyName,
            contactPerson: data.contactPerson,
            email: data.email,
            phone: data.phone,
            addressLine1: data.addressLine1,
            addressLine2: data.addressLine2,
            city: data.city,
            state: data.state,
            pincode: data.pincode,
            gstNumber: data.gstNumber,
            isDefault: false,
        };
        setShippingAddress(address);
        onContinue();
    };

    return (
        <form
            className="checkout-step shipping-form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
        >
            <h2 className="checkout-step__title">Shipping Address</h2>
            <p className="checkout-step__subtitle">
                Enter the delivery address for your order
            </p>

            <div className="shipping-form__grid">
                {/* Row 1: Company + Contact */}
                <div className="shipping-form__field">
                    <Input
                        label="Company Name"
                        required
                        placeholder="e.g. Acme Corporation"
                        error={errors.companyName?.message}
                        {...register('companyName')}
                    />
                </div>
                <div className="shipping-form__field">
                    <Input
                        label="Contact Person"
                        required
                        placeholder="e.g. Rajesh Kumar"
                        error={errors.contactPerson?.message}
                        {...register('contactPerson')}
                    />
                </div>

                {/* Row 2: Email + Phone */}
                <div className="shipping-form__field">
                    <Input
                        label="Email Address"
                        type="email"
                        required
                        placeholder="e.g. rajesh@acmecorp.com"
                        error={errors.email?.message}
                        {...register('email')}
                    />
                </div>
                <div className="shipping-form__field">
                    <Input
                        label="Phone Number"
                        type="tel"
                        required
                        placeholder="+91 9876543210"
                        helperText="Indian mobile numbers only (+91)"
                        error={errors.phone?.message}
                        {...register('phone')}
                    />
                </div>

                {/* Row 3: Address Line 1 (full-width) */}
                <div className="shipping-form__field shipping-form__field--full">
                    <Input
                        label="Address Line 1"
                        required
                        placeholder="Street address, building name"
                        error={errors.addressLine1?.message}
                        {...register('addressLine1')}
                    />
                </div>

                {/* Row 4: Address Line 2 (full-width) */}
                <div className="shipping-form__field shipping-form__field--full">
                    <Input
                        label="Address Line 2"
                        placeholder="Apartment, suite, landmark (optional)"
                        error={errors.addressLine2?.message}
                        {...register('addressLine2')}
                    />
                </div>

                {/* Row 5: City + State + Pincode */}
                <div className="shipping-form__field">
                    <Input
                        label="City"
                        required
                        placeholder="e.g. Gurugram"
                        helperText="State will be auto-detected"
                        error={errors.city?.message}
                        {...register('city')}
                    />
                </div>
                <div className="shipping-form__field">
                    <div className="input-group">
                        <label
                            htmlFor="state-select"
                            className="input-group__label input-group__label--required"
                        >
                            State
                        </label>
                        <select
                            id="state-select"
                            className={`input-group__field shipping-form__select${errors.state ? ' input-group__field--error' : ''
                                }`}
                            {...register('state')}
                            defaultValue=""
                        >
                            <option value="" disabled>
                                Select state
                            </option>
                            {INDIAN_STATES.map((s) => (
                                <option key={s} value={s}>
                                    {s}
                                </option>
                            ))}
                        </select>
                        {errors.state && (
                            <span className="input-group__error" role="alert">
                                {errors.state.message}
                            </span>
                        )}
                    </div>
                </div>
                <div className="shipping-form__field">
                    <Input
                        label="Pincode"
                        required
                        placeholder="e.g. 122001"
                        maxLength={6}
                        error={errors.pincode?.message}
                        {...register('pincode')}
                    />
                </div>

                {/* Row 6: GST (full-width) */}
                <div className="shipping-form__field shipping-form__field--full">
                    <Input
                        label="GST Number"
                        placeholder="e.g. 06AABCU9603R1ZM (optional)"
                        helperText="Required for GST invoice"
                        error={errors.gstNumber?.message}
                        {...register('gstNumber')}
                    />
                </div>
            </div>

            {/* Save for future */}
            <label className="shipping-form__save">
                <input type="checkbox" {...register('saveForFuture')} />
                <span>Save this address for future orders</span>
            </label>

            {/* Submit */}
            <div className="checkout-step__actions">
                <button type="submit" className="btn btn-primary btn-lg checkout-step__continue">
                    Continue to Payment
                </button>
            </div>
        </form>
    );
}
