<script setup>
import Myfooter from '../../../component/helper/footer.vue'
import man from '../../../asset/image/img_man_tarifs.webp'
import factory from '../../../asset/image/img_factory_tarifs.webp'
import { t } from '../../../locale'
</script>

<template>
    <div class="pricing-header space-y-10 items-center justify-center bg-[#F7FAFB00] pl-90 pr-10 pt-20">
        <div class="">
            <p class="font-family-[Work Sans] font-semibold text-[36px] leading-[100%] text-[#000000]">{{ t('prices.title') }}</p>
        </div>
        <div class="">
            <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000]">{{ t('prices.subtitle') }}</p>
        </div>
        <div class="h-px w-277.25  bg-[#F2F5F7]"></div>
    </div>
    <!--Middle two part-->
    <div class="pricing-cards flex justify-center items-center gap-45 py-5 pb-25">
        <div class="pricing-card-block">
            <div class="font-family-[Work Sans] font-thin text-[36px] leading-[235%] text-[#000000]"><p>{{ t('prices.individuals') }}</p></div>
            <div class="w-128.5 h-203.25 t-[541px] l-[195px] shadow-md pb-10">
                <div class="flex justify-center items-center "><img :src="man"></div>
                <p class="font-family-[Work Sans] font-thin text-[144px] leading-[235%] text-[#000000] text-center">03%</p>
                <div class="justify-center items-center ">
                    <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000] text-center">
                        {{ t('prices.accountTopUp') }}<br>
                        <div class="w-24.25 h-0.75 t-[1029px] l-[395px] bg-[#FA4A4D1A] ml-50 mt-5 justify-center items-center"></div><br>
                        <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000] text-center">$03 {{ t('prices.cardCreation') }}</p><br><br>
                        <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000] text-center">0.5% {{ t('prices.transferFee') }}</p><br><br>
                    </p>
                    <div class="flex justify-center items-center "><button class="w-43 h-13.75 t-[1233px] l-[377px] rounded-[27.5px] bg-[#FA4A4D] font-family-[Work Sans] font-light text-[18px] leading-[100%] text-[#FFFFFF]">{{ t('common.register') }}</button></div>
                </div>
            </div>
        </div>
        <div class="pricing-card-block">
            <div class="font-family-[Work Sans] font-thin text-[36px] leading-[235%] text-[#000000]"><p>{{ t('prices.companies') }}</p></div>
            <div class="w-128.5 h-203.25 t-[541px] l-[195px] shadow-md pb-10">
                <div class="flex justify-center items-center "><img :src="factory"></div>
                <p class="font-family-[Work Sans] font-thin text-[144px] leading-[235%] text-[#000000] text-center">03%</p>
                <div class="">
                    <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000] text-center">
                        {{ t('prices.accountTopUp') }}<br>
                        <div class="w-24.25 h-0.75 t-[1029px] l-[395px]  bg-[#FA4A4D1A] ml-50 mt-5 justify-center items-center"></div><br>
                        <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000] text-center">$03 {{ t('prices.cardCreation') }}</p><br><br>
                        <p class="font-family-[Work Sans] font-light text-[24px] leading-[152%] text-[#000000] text-center">$02 {{ t('prices.teamMember') }}</p><br><br>
                    </p>
                    <div class="flex justify-center items-center "><button class="w-43 h-13.75 t-[1233px] l-[377px] rounded-[27.5px] bg-[#FA4A4D] font-family-[Work Sans] font-light text-[18px] leading-[100%] text-[#FFFFFF]">{{ t('common.register') }}</button></div>
                </div>
            </div>
        </div>
    </div>
    <Myfooter/>
</template>

<style scoped>
button {
    cursor: pointer;
}

@media (max-width: 1410px) {
    .pricing-header {
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .pricing-header p {
        font-size: clamp(24px, 2.2vw, 36px);
        line-height: 1.2;
    }

    .pricing-cards {
        flex-direction: column;
        gap: 2rem;
    }

    .pricing-card-block {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .pricing-card-block > div:last-child {
        width: min(100%, 514px);
        height: auto;
    }
}
</style>
