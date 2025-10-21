
import React from 'react';
import type { UsageItem } from '../types';
import { AlertTriangle } from './icons';

interface UsageTableProps {
  title: string;
  data: UsageItem[];
}

const UsageTable: React.FC<UsageTableProps> = ({ title, data }) => (
  <div className="mb-8 p-4 bg-white rounded-xl shadow-lg border border-gray-100 transition-shadow hover:shadow-xl">
    <h3 className="text-xl font-semibold mb-4 text-indigo-700 border-b pb-2 flex items-center">
      <AlertTriangle className="w-5 h-5 mr-2 text-indigo-500"/> {title}
    </h3>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">조동사</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">한국어 의미</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">설명</th>
            <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">예문</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200 text-sm">
          {data.map((item, index) => (
            <tr key={index} className="hover:bg-indigo-50 transition duration-150">
              <td className="px-4 py-4 whitespace-nowrap font-bold text-gray-800">{item.modal}</td>
              <td className="px-4 py-4 text-indigo-600 font-medium">{item.meaning}</td>
              <td className="px-4 py-4 text-gray-700 leading-snug">{item.description}</td>
              <td className="px-4 py-4 italic text-gray-500">{item.example}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default UsageTable;
