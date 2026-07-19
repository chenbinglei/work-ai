import {
	ajax
} from '@/utils/request.js';

// 小程序用户提现放电收益
export function withdrawMoney(data) {
	return ajax({
		url: "/swebapp/userInfo/withdrawMoney",
		data
	})
};